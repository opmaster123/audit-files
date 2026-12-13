import React, { useState } from "react";
import {
  Target,
  Sparkles,
  CheckCircle2,
  Clock,
  Award,
  ArrowRight,
  ArrowLeft,
  Calendar,
  Layers,
  ChevronRight,
  ExternalLink,
  Plus,
  Printer,
  Share2,
  RotateCcw,
  BookOpen,
  Wand2,
  ShieldCheck,
  Briefcase,
  TrendingUp,
  Sliders,
  Check,
  AlertCircle,
  FileText,
  Copy,
  Brain,
  Scale
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  CareerDevelopmentPlan,
  CareerExperienceLevel,
  SpecializationId,
  CertificationId,
  PlanQuarter,
  SmartGoal,
  GoalStatus,
  WeeklyActionTask,
  SPECIALIZATIONS_DB,
  CERTIFICATIONS_DB,
  MASTER_SKILLS_DB,
  generateDefaultPlanGoals,
  saveStoredCareerPlan
} from "@/data/interviewProSuite/careerDevelopmentPlanData";
import { TabMode } from "./proSuiteTypes";

interface AnnualCareerPlanManagerProps {
  plan: CareerDevelopmentPlan;
  onUpdatePlan: (newPlan: CareerDevelopmentPlan) => void;
  onNavigateTab: (tab: TabMode) => void;
}

export function AnnualCareerPlanManager({
  plan,
  onUpdatePlan,
  onNavigateTab
}: AnnualCareerPlanManagerProps) {
  // --- UI State ---
  const [isWizardOpen, setIsWizardOpen] = useState(false);
  const [wizardStep, setWizardStep] = useState(1);
  const [isPrintModalOpen, setIsPrintModalOpen] = useState(false);
  const [isShareModalOpen, setIsShareModalOpen] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeQuarterFilter, setActiveQuarterFilter] = useState<PlanQuarter>(
    plan.planType === "90days" ? "Sprint_90d" : (plan.activeQuarter || "Q1")
  );

  // --- Wizard Form Draft State ---
  const [draftLevel, setDraftLevel] = useState<CareerExperienceLevel>(plan.experienceLevel);
  const [draftSpecializations, setDraftSpecializations] = useState<SpecializationId[]>(
    plan.selectedSpecializations.length > 0 ? plan.selectedSpecializations : ["internal_audit", "governance_grc"]
  );
  const [draftCertifications, setDraftCertifications] = useState<CertificationId[]>(
    plan.selectedCertifications.length > 0 ? plan.selectedCertifications : ["CIA"]
  );
  const [draftPlanType, setDraftPlanType] = useState<"annual" | "90days">(plan.planType);
  const [draftName, setDraftName] = useState<string>(plan.candidateName);
  const [draftJobTitle, setDraftJobTitle] = useState<string>(plan.targetJobTitle);

  // --- Calculations ---
  const totalGoals = plan.goals.length;
  const completedGoals = plan.goals.filter(g => g.status === "completed").length;
  const inProgressGoals = plan.goals.filter(g => g.status === "in_progress").length;
  const overallCalculatedPercent = totalGoals > 0
    ? Math.round(plan.goals.reduce((acc, g) => acc + g.progressPercent, 0) / totalGoals)
    : 0;

  const currentQuarterGoals = plan.goals.filter(g =>
    plan.planType === "90days" ? g.quarter === "Sprint_90d" : g.quarter === activeQuarterFilter
  );

  // --- Goal Progress & Toggle Handlers ---
  const handleToggleGoalStatus = (goalId: string) => {
    const updatedGoals = plan.goals.map(g => {
      if (g.id !== goalId) return g;
      const nextStatus: GoalStatus = g.status === "completed" ? "in_progress" : "completed";
      const nextProgress = nextStatus === "completed" ? 100 : 50;
      return { ...g, status: nextStatus, progressPercent: nextProgress };
    });

    const newOverall = Math.round(updatedGoals.reduce((a, b) => a + b.progressPercent, 0) / updatedGoals.length);
    const updatedPlan: CareerDevelopmentPlan = {
      ...plan,
      goals: updatedGoals,
      overallProgress: newOverall,
      lastUpdated: new Date().toISOString().split("T")[0]
    };
    onUpdatePlan(updatedPlan);
    saveStoredCareerPlan(updatedPlan);
  };

  const handleUpdateGoalProgress = (goalId: string, delta: number) => {
    const updatedGoals = plan.goals.map(g => {
      if (g.id !== goalId) return g;
      const newProgress = Math.min(100, Math.max(0, g.progressPercent + delta));
      const newStatus: GoalStatus = newProgress === 100 ? "completed" : newProgress > 0 ? "in_progress" : "not_started";
      return { ...g, progressPercent: newProgress, status: newStatus };
    });

    const newOverall = Math.round(updatedGoals.reduce((a, b) => a + b.progressPercent, 0) / updatedGoals.length);
    const updatedPlan: CareerDevelopmentPlan = {
      ...plan,
      goals: updatedGoals,
      overallProgress: newOverall,
      lastUpdated: new Date().toISOString().split("T")[0]
    };
    onUpdatePlan(updatedPlan);
    saveStoredCareerPlan(updatedPlan);
  };

  const handleToggleWeeklyTask = (taskId: string) => {
    const updatedTasks = plan.weeklyTasks.map(t => {
      if (t.id !== taskId) return t;
      return { ...t, completed: !t.completed };
    });

    const updatedPlan: CareerDevelopmentPlan = {
      ...plan,
      weeklyTasks: updatedTasks,
      lastUpdated: new Date().toISOString().split("T")[0]
    };
    onUpdatePlan(updatedPlan);
    saveStoredCareerPlan(updatedPlan);
  };

  const handleSwitchPlanType = (newType: "annual" | "90days") => {
    const freshGoals = generateDefaultPlanGoals(plan.experienceLevel, plan.selectedSpecializations, newType);
    const newQuarter = newType === "90days" ? "Sprint_90d" : "Q1";
    setActiveQuarterFilter(newQuarter);

    const updatedPlan: CareerDevelopmentPlan = {
      ...plan,
      planType: newType,
      activeQuarter: newQuarter,
      goals: freshGoals,
      overallProgress: newType === "90days" ? 25 : 38,
      lastUpdated: new Date().toISOString().split("T")[0]
    };
    onUpdatePlan(updatedPlan);
    saveStoredCareerPlan(updatedPlan);
  };

  // --- Wizard Submission ---
  const handleSaveWizard = () => {
    const generatedGoals = generateDefaultPlanGoals(draftLevel, draftSpecializations, draftPlanType);
    const updatedPlan: CareerDevelopmentPlan = {
      ...plan,
      candidateName: draftName.trim() || plan.candidateName,
      targetJobTitle: draftJobTitle.trim() || plan.targetJobTitle,
      experienceLevel: draftLevel,
      selectedSpecializations: draftSpecializations,
      selectedCertifications: draftCertifications,
      planType: draftPlanType,
      activeQuarter: draftPlanType === "90days" ? "Sprint_90d" : "Q1",
      goals: generatedGoals,
      overallProgress: draftPlanType === "90days" ? 15 : 20,
      lastUpdated: new Date().toISOString().split("T")[0]
    };

    setActiveQuarterFilter(draftPlanType === "90days" ? "Sprint_90d" : "Q1");
    onUpdatePlan(updatedPlan);
    saveStoredCareerPlan(updatedPlan);
    setIsWizardOpen(false);
    setWizardStep(1);
  };

  const toggleSpecializationInWizard = (specId: SpecializationId) => {
    if (draftSpecializations.includes(specId)) {
      if (draftSpecializations.length > 1) {
        setDraftSpecializations(draftSpecializations.filter(id => id !== specId));
      }
    } else {
      setDraftSpecializations([...draftSpecializations, specId]);
    }
  };

  const toggleCertificationInWizard = (certId: CertificationId) => {
    if (draftCertifications.includes(certId)) {
      if (draftCertifications.length > 1) {
        setDraftCertifications(draftCertifications.filter(id => id !== certId));
      }
    } else {
      setDraftCertifications([...draftCertifications, certId]);
    }
  };

  return (
    <div className="space-y-6 font-sans">
      {/* ========================================================================= */}
      {/* 1. EXECUTIVE HERO BANNER & CONTROL COCKPIT */}
      {/* ========================================================================= */}
      <div className="relative overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/40 via-card to-background p-6 md:p-8 shadow-xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

        <div className="relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          {/* Candidate Profile & Targets */}
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-800 border border-emerald-500/30 flex items-center gap-1.5 shadow-2xs">
                <Target className="w-3.5 h-3.5" />
                منظومة التطوير المهني السنوي الشاملة
              </span>

              <span className="px-3 py-1 rounded-full text-xs font-bold bg-secondary text-secondary-foreground border border-border">
                {plan.planType === "90days" ? "⚡ وضع الخطة السريعة (90 يوماً)" : "📅 خطة الأرباع السنوية (Q1 - Q4)"}
              </span>

              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-primary/10 text-primary border border-primary/20">
                المستوى: {
                  plan.experienceLevel === "graduate" ? "حديث تخرج" :
                    plan.experienceLevel === "junior" ? "ممارس مبتدئ (1-3 سنوات)" :
                      plan.experienceLevel === "mid" ? "أخصائي / مراجع أول (4-7 سنوات)" : "رئيس فريق / مدير (+8 سنوات)"
                }
              </span>
            </div>

            <h1 className="text-2xl md:text-3xl lg:text-4xl font-black text-foreground tracking-tight leading-snug">
              خطة النمو والتطوير المهني السنوية: <span className="text-emerald-800">{plan.candidateName}</span>
            </h1>

            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              المسار المهني المستهدف: <strong className="text-foreground">{plan.targetJobTitle}</strong>
              <span className="mx-2 text-border">•</span>
              الشهادات المستهدفة: {plan.selectedCertifications.map(c => (
                <span key={c} className="inline-block px-2 py-0.5 mx-1 rounded-md bg-secondary text-foreground text-[11px] font-mono font-bold border border-border">
                  {c}
                </span>
              ))}
            </p>

            <div className="flex items-center gap-2 pt-2 flex-wrap text-xs">
              <button
                type="button"
                onClick={() => {
                  setDraftLevel(plan.experienceLevel);
                  setDraftSpecializations(plan.selectedSpecializations);
                  setDraftCertifications(plan.selectedCertifications);
                  setDraftPlanType(plan.planType);
                  setDraftName(plan.candidateName);
                  setDraftJobTitle(plan.targetJobTitle);
                  setWizardStep(1);
                  setIsWizardOpen(true);
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black flex items-center gap-2 shadow-lg shadow-emerald-600/25 transition-all hover:-translate-y-0.5 cursor-pointer"
              >
                <Wand2 className="w-4 h-4" />
                <span>إعادة بناء الخطة بالمعالج الذكي (Wizard)</span>
              </button>

              <button
                type="button"
                onClick={() => setIsPrintModalOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground font-bold border border-border flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-muted-foreground" />
                <span>طباعة / تصدير التقرير (PDF)</span>
              </button>

              <button
                type="button"
                onClick={() => setIsShareModalOpen(true)}
                className="px-3.5 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground font-bold border border-border flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-muted-foreground" />
                <span>مشاركة مع مرشد مهني</span>
              </button>

              <div className="flex items-center gap-1 bg-secondary/80 p-1 rounded-xl border border-border">
                <button
                  type="button"
                  onClick={() => handleSwitchPlanType("annual")}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer",
                    plan.planType === "annual" ? "bg-emerald-600 text-white shadow-xs" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  سنوية (4 أرباع)
                </button>
                <button
                  type="button"
                  onClick={() => handleSwitchPlanType("90days")}
                  className={cn(
                    "px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all cursor-pointer",
                    plan.planType === "90days" ? "bg-emerald-600 text-white shadow-xs" : "text-muted-foreground hover:text-foreground"
                  )}
                >
                  سريعة (90 يوم)
                </button>
              </div>
            </div>
          </div>

          {/* Overall Progress Dial Card */}
          <div className="w-full lg:w-72 rounded-2xl bg-card/90 border border-border/80 p-5 shadow-lg space-y-3 shrink-0">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-muted-foreground">نسبة إنجاز الخطة الإجمالية</span>
              <span className="text-xs font-mono font-black text-emerald-800">
                {completedGoals} / {totalGoals} أهداف مكتملة
              </span>
            </div>

            <div className="flex items-baseline gap-2">
              <span className="text-4xl font-black font-mono text-foreground tracking-tight">
                {overallCalculatedPercent}%
              </span>
              <span className="text-xs text-muted-foreground font-medium">جاهزية المسار المهني</span>
            </div>

            {/* Custom Multi-bar Progress */}
            <div className="w-full h-3 rounded-full bg-secondary overflow-hidden flex border border-border">
              <div
                className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all duration-700 ease-out"
                style={{ width: `${overallCalculatedPercent}%` }}
              />
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1 text-[11px]">
              <div className="p-2 rounded-xl bg-secondary/50 border border-border/60">
                <span className="text-muted-foreground block">قيد التنفيذ:</span>
                <strong className="text-foreground font-mono">{inProgressGoals} أهداف</strong>
              </div>
              <div className="p-2 rounded-xl bg-secondary/50 border border-border/60">
                <span className="text-muted-foreground block">آخر تحديث:</span>
                <strong className="text-foreground font-mono">{plan.lastUpdated}</strong>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. SMART RECOMMENDATION: NEXT BEST ACTION (التوصية الذكية التالية) */}
      {/* ========================================================================= */}
      {plan.nextBestAction && (
        <div className="p-4 md:p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-card to-secondary/30 border border-emerald-500/30 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-800 flex items-center justify-center shrink-0 border border-emerald-500/30 mt-0.5">
              <Sparkles className="w-5 h-5 text-emerald-800 animate-pulse" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-800 border border-emerald-500/30">
                  التوصية الذكية الفورية (Next Best Action)
                </span>
                <span className="text-[11px] text-muted-foreground font-medium">
                  {plan.nextBestAction.reason}
                </span>
              </div>
              <h2 className="text-sm md:text-base font-black text-foreground">
                {plan.nextBestAction.title}
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {plan.nextBestAction.description}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigateTab(plan.nextBestAction.targetTab as TabMode)}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black shrink-0 flex items-center gap-2 shadow-md shadow-emerald-600/20 transition-all hover:-translate-y-0.5 cursor-pointer self-stretch md:self-auto justify-center"
          >
            <span>{plan.nextBestAction.buttonLabel}</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. QUARTERS SELECTOR & SMART GOALS ENGINE */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        {/* Quarter Nav Pills */}
        <div className="flex items-center justify-between flex-wrap gap-3 pb-1 border-b border-border">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-emerald-800" />
            <h2 className="text-sm md:text-base font-black text-foreground">
              {plan.planType === "90days" ? "مراحل خطة الـ 90 يوماً المركزة" : "أرباع الخطة السنوية (Quarterly Milestones)"}
            </h2>
          </div>

          {plan.planType === "annual" ? (
            <div className="flex items-center gap-1.5 bg-secondary/80 p-1 rounded-2xl border border-border">
              {(["Q1", "Q2", "Q3", "Q4"] as PlanQuarter[]).map((q) => {
                const qGoals = plan.goals.filter(g => g.quarter === q);
                const qPercent = qGoals.length > 0
                  ? Math.round(qGoals.reduce((a, b) => a + b.progressPercent, 0) / qGoals.length)
                  : 0;

                const qLabel = q === "Q1" ? "الربع الأول: التأسيس والمعايير" :
                  q === "Q2" ? "الربع الثاني: الفحص الميداني والتقنية" :
                    q === "Q3" ? "الربع الثالث: المحاكاة والتواصل القيادي" : "الربع الرابع: الاعتماد والجاهزية 360°";

                return (
                  <button
                    key={q}
                    type="button"
                    onClick={() => setActiveQuarterFilter(q)}
                    className={cn(
                      "px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer",
                      activeQuarterFilter === q
                        ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/20"
                        : "text-muted-foreground hover:text-foreground hover:bg-card"
                    )}
                  >
                    <span>{q}</span>
                    <span className={cn(
                      "text-[10px] font-mono px-1.5 py-0.2 rounded-md",
                      activeQuarterFilter === q ? "bg-white/20 text-white" : "bg-secondary text-muted-foreground"
                    )}>
                      {qPercent}%
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="px-3 py-1 rounded-xl bg-emerald-500/10 text-emerald-800 border border-emerald-500/20 text-xs font-bold">
              3 دورات مكثفة (Sprint 30 Days) للجاهزية السريعة
            </div>
          )}
        </div>

        {/* Goals Grid for Active Quarter */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {currentQuarterGoals.map((goal) => {
            const isCompleted = goal.status === "completed";
            const isInProgress = goal.status === "in_progress";

            return (
              <div
                key={goal.id}
                className={cn(
                  "p-5 rounded-2xl border transition-all duration-300 relative group flex flex-col justify-between gap-4 shadow-xs",
                  isCompleted
                    ? "bg-emerald-950/20 border-emerald-500/40"
                    : isInProgress
                      ? "bg-card border-border hover:border-emerald-500/40 hover:shadow-md"
                      : "bg-card/60 border-border/70 opacity-90 hover:opacity-100"
                )}
              >
                <div className="space-y-3">
                  {/* Top Badges & Priority */}
                  <div className="flex items-center justify-between gap-2 flex-wrap">
                    <div className="flex items-center gap-1.5">
                      <span className={cn(
                        "px-2.5 py-0.5 rounded-md text-[10px] font-bold uppercase",
                        goal.priority === "high" ? "bg-rose-500/15 text-rose-300 border border-rose-500/30" :
                          goal.priority === "medium" ? "bg-amber-500/15 text-amber-300 border border-amber-500/30" :
                            "bg-secondary text-muted-foreground border border-border"
                      )}>
                        أولوية {goal.priority === "high" ? "عالية" : goal.priority === "medium" ? "متوسطة" : "عادية"}
                      </span>

                      <span className="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-secondary text-foreground border border-border">
                        {goal.monthTarget}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleToggleGoalStatus(goal.id)}
                      className={cn(
                        "flex items-center gap-1.5 px-2.5 py-1 rounded-xl text-xs font-bold transition-all cursor-pointer",
                        isCompleted
                          ? "bg-emerald-500 text-white shadow-xs"
                          : "bg-secondary text-muted-foreground hover:text-foreground hover:bg-emerald-500/10 border border-border"
                      )}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{isCompleted ? "مكتمل بنجاح ✓" : "تحديد كمكتمل"}</span>
                    </button>
                  </div>

                  {/* Goal Title & Description */}
                  <div>
                    <h3 className={cn(
                      "text-base font-black leading-snug",
                      isCompleted ? "text-emerald-800 line-through opacity-85" : "text-foreground"
                    )}>
                      {goal.title}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                      {goal.description}
                    </p>
                  </div>

                  {/* KPI Metric Box */}
                  <div className="p-3 rounded-xl bg-secondary/40 border border-border/80 text-xs space-y-1">
                    <div className="flex items-center gap-1.5 text-muted-foreground text-[11px] font-bold">
                      <TrendingUp className="w-3 h-3 text-emerald-800" />
                      <span>مؤشر القياس العملي (KPI):</span>
                    </div>
                    <p className="text-foreground text-xs font-medium">
                      {goal.kpiMetric}
                    </p>
                    <div className="text-[11px] text-emerald-800 pt-0.5 flex items-center gap-1">
                      <Award className="w-3 h-3" />
                      <span>المخرج: <strong>{goal.deliverableName}</strong></span>
                    </div>
                  </div>
                </div>

                {/* Bottom Progress Controls & Direct Tool Shortcut */}
                <div className="pt-3 border-t border-border/80 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground text-[11px]">نسبة الإنجاز الفعلية:</span>
                    <div className="flex items-center gap-1 font-mono font-black text-foreground">
                      <button
                        type="button"
                        onClick={() => handleUpdateGoalProgress(goal.id, -25)}
                        className="w-5 h-5 rounded bg-secondary hover:bg-secondary/80 flex items-center justify-center text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                        title="إنقاص 25%"
                      >
                        -
                      </button>
                      <span className="w-10 text-center">{goal.progressPercent}%</span>
                      <button
                        type="button"
                        onClick={() => handleUpdateGoalProgress(goal.id, +25)}
                        className="w-5 h-5 rounded bg-secondary hover:bg-secondary/80 flex items-center justify-center text-xs text-muted-foreground hover:text-foreground cursor-pointer"
                        title="زيادة 25%"
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 transition-all duration-500"
                      style={{ width: `${goal.progressPercent}%` }}
                    />
                  </div>

                  {/* Action Links Grid: Internal Tool + Map Journey Station */}
                  <div className="grid grid-cols-1 gap-2">
                    {/* Direct Link to Platform Tool */}
                    <button
                      type="button"
                      onClick={() => onNavigateTab(goal.linkedToolTab as TabMode)}
                      className="py-2 px-3 rounded-xl bg-secondary/80 hover:bg-primary/10 text-foreground hover:text-primary border border-border hover:border-primary/30 text-xs font-bold flex items-center justify-between transition-all cursor-pointer group/link"
                    >
                      <span className="flex items-center gap-1.5 truncate">
                        <Sparkles className="w-3.5 h-3.5 text-primary shrink-0" />
                        <span className="truncate">المحتوى: <strong>{goal.linkedToolName}</strong></span>
                      </span>
                      <ArrowLeft className="w-3.5 h-3.5 shrink-0 group-hover/link:-translate-x-1 transition-transform text-muted-foreground group-hover/link:text-primary" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. SPLIT SECTION: WEEKLY ACTION ITEMS & MILESTONES CALENDAR */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Weekly Action Checklist (Left 7 cols) */}
        <div className="lg:col-span-7 bg-card border border-border p-5 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-800" />
              <h2 className="text-sm md:text-base font-black text-foreground">
                المهام الميدانية المستحقة هذا الشهر (Action Items)
              </h2>
            </div>
            <span className="text-xs font-mono font-bold text-muted-foreground">
              {plan.weeklyTasks.filter(t => t.completed).length} / {plan.weeklyTasks.length} مكتمل
            </span>
          </div>

          <div className="space-y-2">
            {plan.weeklyTasks.map((task) => (
              <div
                key={task.id}
                className={cn(
                  "p-3 rounded-xl border transition-all flex items-start justify-between gap-3 text-xs",
                  task.completed
                    ? "bg-secondary/40 border-border/60 opacity-80"
                    : "bg-secondary/20 border-border hover:border-emerald-500/40"
                )}
              >
                <div className="flex items-start gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleToggleWeeklyTask(task.id)}
                    className={cn(
                      "w-4 h-4 rounded-md border flex items-center justify-center shrink-0 mt-0.5 transition-colors cursor-pointer",
                      task.completed
                        ? "bg-emerald-600 border-emerald-600 text-white"
                        : "border-muted-foreground/60 hover:border-emerald-500"
                    )}
                  >
                    {task.completed && <Check className="w-3 h-3" />}
                  </button>
                  <div className="space-y-0.5">
                    <span className={cn(
                      "font-bold block leading-snug",
                      task.completed ? "line-through text-muted-foreground" : "text-foreground"
                    )}>
                      {task.title}
                    </span>
                    <span className="text-[10px] text-muted-foreground block font-mono">
                      الاستحقاق: {task.duePeriod}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigateTab(task.directTabLink as TabMode)}
                  className="text-[11px] font-bold text-emerald-800 hover:text-emerald-700 hover:underline shrink-0 flex items-center gap-1 cursor-pointer"
                >
                  <span>{task.directActionLabel}</span>
                  <ArrowLeft className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Milestones & Certifications Vault (Right 5 cols) */}
        <div className="lg:col-span-5 bg-card border border-border p-5 rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-emerald-800" />
            <h2 className="text-sm md:text-base font-black text-foreground">
              سجل الشهادات والمحطات المهنية المعتمدة
            </h2>
          </div>

          <p className="text-xs text-muted-foreground leading-relaxed">
            الشهادات والاعتمادات المستهدفة ضمن خطة التطوير السنوية، مرتبطة بمحاكاة الاختبارات وبنوك الأسئلة:
          </p>

          <div className="space-y-2.5">
            {plan.selectedCertifications.map((certId) => {
              const certInfo = CERTIFICATIONS_DB.find(c => c.id === certId);
              if (!certInfo) return null;

              return (
                <div
                  key={certId}
                  className="p-3 rounded-xl bg-secondary/30 border border-border/80 flex items-center justify-between gap-3 text-xs"
                >
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-emerald-500/15 text-emerald-800 flex items-center justify-center font-black font-mono shrink-0 border border-emerald-500/30">
                      {certId}
                    </div>
                    <div>
                      <strong className="text-foreground block font-bold leading-tight">
                        {certInfo.nameAr}
                      </strong>
                      <span className="text-[10px] text-muted-foreground font-mono">
                        {certInfo.issuingBody}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onNavigateTab("cia_quiz")}
                    className="px-2.5 py-1 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-800 text-[11px] font-bold border border-emerald-500/30 transition-colors cursor-pointer shrink-0"
                  >
                    بدء الاختبار التجريبي
                  </button>
                </div>
              );
            })}
          </div>

          <div className="p-3.5 rounded-xl bg-gradient-to-r from-emerald-500/10 via-card to-transparent border border-emerald-500/20 text-xs space-y-1">
            <span className="text-emerald-800 font-bold block text-[11px]">ميزة الرقابة والتطوير:</span>
            <p className="text-muted-foreground text-[11px] leading-relaxed">
              كل محاكاة مقابلة أو اختبار يتم إجراؤه في المنصة يتم حفظ درجاته في <strong>سجل التقييمات</strong> وتحديث نقاط الكفاءة تلقائياً.
            </p>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 5. INTERACTIVE 5-STEP PLAN BUILDER WIZARD (MODAL) */}
      {/* ========================================================================= */}
      {isWizardOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-card border border-border rounded-3xl max-w-2xl w-full p-6 md:p-8 shadow-2xl space-y-6 text-right my-8 max-h-[90vh] overflow-y-auto custom-scrollbar" dir="rtl">
            {/* Wizard Header */}
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 text-emerald-800 flex items-center justify-center border border-emerald-500/30">
                  <Wand2 className="w-5 h-5 text-emerald-800" />
                </div>
                <div>
                  <h3 className="text-lg font-black text-foreground">
                    معالج بناء الخطة السنوية الذكية (Smart Plan Wizard)
                  </h3>
                  <span className="text-xs text-muted-foreground font-mono">
                    الخطوة {wizardStep} من 5
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsWizardOpen(false)}
                className="w-8 h-8 rounded-full bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Step Progress Tracker */}
            <div className="grid grid-cols-5 gap-1.5">
              {[1, 2, 3, 4, 5].map((st) => (
                <div
                  key={st}
                  className={cn(
                    "h-2 rounded-full transition-all",
                    st <= wizardStep ? "bg-emerald-500" : "bg-secondary"
                  )}
                />
              ))}
            </div>

            {/* Step 1: Candidate Level & Info */}
            {wizardStep === 1 && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <h4 className="text-base font-black text-foreground">1. حدد مستواك المهني وخبرتك الحالية</h4>
                  <p className="text-xs text-muted-foreground">
                    سيقوم النظام بتفصيل الأهداف السنوية وصعوبة الأسئلة والمحاكاة بناءً على هذه الشريحة:
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-foreground block">الاسم المهني / الثلاثي:</label>
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-secondary/40 border border-border text-foreground text-xs focus:outline-hidden focus:border-emerald-500"
                    placeholder="مثال: سارة العتيبي"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-bold text-foreground block">المسمى الوظيفي المستهدف:</label>
                  <input
                    type="text"
                    value={draftJobTitle}
                    onChange={(e) => setDraftJobTitle(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl bg-secondary/40 border border-border text-foreground text-xs focus:outline-hidden focus:border-emerald-500"
                    placeholder="مثال: رئيس فريق مراجعة داخلية / مدير حوكمة ومخاطر"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {[
                    { id: "graduate", title: "حديث تخرج (Fresh Graduate)", desc: "0-1 سنة خبرة • التأسيس المعياري والمصطلحات" },
                    { id: "junior", title: "ممارس مبتدئ (Junior / Associate)", desc: "1-3 سنوات • برامج العمل الميداني وأوراق العمل" },
                    { id: "mid", title: "مراجع / أخصائي أول (Senior Specialist)", desc: "4-7 سنوات • قيادة المهمات وصياغة التقارير" },
                    { id: "senior_lead", title: "رئيس فريق / مدير (Lead / CAE)", desc: "+8 سنوات • الحوكمة ولجان المجلس واستراتيجية الرقابة" },
                  ].map((lvl) => (
                    <button
                      key={lvl.id}
                      type="button"
                      onClick={() => setDraftLevel(lvl.id as CareerExperienceLevel)}
                      className={cn(
                        "p-3.5 rounded-2xl border text-right transition-all cursor-pointer space-y-1",
                        draftLevel === lvl.id
                          ? "bg-emerald-500/15 border-emerald-500/60 shadow-xs ring-2 ring-emerald-500/30"
                          : "bg-secondary/30 border-border hover:border-emerald-500/30 hover:bg-secondary/50"
                      )}
                    >
                      <strong className="text-foreground text-xs font-black block">{lvl.title}</strong>
                      <p className="text-[11px] text-muted-foreground">{lvl.desc}</p>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Target Specializations */}
            {wizardStep === 2 && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <h4 className="text-base font-black text-foreground">2. اختر التخصصات المستهدفة للتطوير (يمكن اختيار أكثر من تخصص)</h4>
                  <p className="text-xs text-muted-foreground">
                    حدد الفروع المالية والرقابية التي ترغب في صقل مهاراتك فيها خلال العام:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {SPECIALIZATIONS_DB.map((spec) => {
                    const isSelected = draftSpecializations.includes(spec.id);
                    return (
                      <button
                        key={spec.id}
                        type="button"
                        onClick={() => toggleSpecializationInWizard(spec.id)}
                        className={cn(
                          "p-3.5 rounded-2xl border text-right transition-all cursor-pointer space-y-1.5 flex flex-col justify-between",
                          isSelected
                            ? "bg-emerald-500/15 border-emerald-500/60 ring-2 ring-emerald-500/30 shadow-xs"
                            : "bg-secondary/30 border-border hover:border-emerald-500/30 hover:bg-secondary/50"
                        )}
                      >
                        <div>
                          <div className="flex items-center justify-between">
                            <strong className="text-foreground text-xs font-black block">{spec.titleAr}</strong>
                            <span className={cn(
                              "w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold",
                              isSelected ? "bg-emerald-500 text-white" : "border border-border text-transparent"
                            )}>
                              ✓
                            </span>
                          </div>
                          <span className="text-[10px] text-emerald-800 font-mono block mt-0.5">{spec.badge}</span>
                          <p className="text-[11px] text-muted-foreground line-clamp-2 mt-1">{spec.description}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 3: Target Certifications */}
            {wizardStep === 3 && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <h4 className="text-base font-black text-foreground">3. اختر الشهادات المهنية المستهدفة خلال العام</h4>
                  <p className="text-xs text-muted-foreground">
                    سيتم تخصيص أهداف الربعين الثالث والرابع لربطك ببنوك الأسئلة والمحاكاة الخاصة بهذه الشهادات:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {CERTIFICATIONS_DB.map((cert) => {
                    const isSelected = draftCertifications.includes(cert.id);
                    return (
                      <button
                        key={cert.id}
                        type="button"
                        onClick={() => toggleCertificationInWizard(cert.id)}
                        className={cn(
                          "p-3.5 rounded-2xl border text-right transition-all cursor-pointer flex items-start justify-between gap-3",
                          isSelected
                            ? "bg-emerald-500/15 border-emerald-500/60 ring-2 ring-emerald-500/30 shadow-xs"
                            : "bg-secondary/30 border-border hover:border-emerald-500/30 hover:bg-secondary/50"
                        )}
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-800 text-xs font-mono font-black">
                              {cert.id}
                            </span>
                            <strong className="text-foreground text-xs font-black">{cert.nameAr}</strong>
                          </div>
                          <p className="text-[11px] text-muted-foreground line-clamp-2">{cert.summary}</p>
                        </div>
                        <span className={cn(
                          "w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5",
                          isSelected ? "bg-emerald-500 text-white" : "border border-border text-transparent"
                        )}>
                          ✓
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Step 4: Skills Initial Self-Rating Preview */}
            {wizardStep === 4 && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <h4 className="text-base font-black text-foreground">4. معاينة منظومة المهارات الشاملة (17 مهارة)</h4>
                  <p className="text-xs text-muted-foreground">
                    تتوزع خطتك السنوية عبر 3 محاور متوازنة (فنية متخصصة + ناعمة وقيادية + تقنية ورقمية):
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div className="p-4 rounded-2xl bg-secondary/40 border border-border space-y-2">
                    <div className="flex items-center gap-1.5 text-emerald-800 font-bold text-xs">
                      <ShieldCheck className="w-4 h-4" />
                      <span>7 مهارات فنية</span>
                    </div>
                    <ul className="text-[11px] text-muted-foreground space-y-1 leading-relaxed">
                      <li>• معايير IIA GIAS 2024</li>
                      <li>• إطار COSO IC & ERM</li>
                      <li>• خطوط الدفاع و ISO 37000</li>
                      <li>• لوائح حوكمة CMA و DOA</li>
                      <li>• ضوابط NCA ECC و ITGC</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-secondary/40 border border-border space-y-2">
                    <div className="flex items-center gap-1.5 text-teal-300 font-bold text-xs">
                      <Brain className="w-4 h-4" />
                      <span>6 مهارات قيادية وناعمة</span>
                    </div>
                    <ul className="text-[11px] text-muted-foreground space-y-1 leading-relaxed">
                      <li>• تقنية STAR في الإقناع</li>
                      <li>• التفكير النقدي والشك المهني</li>
                      <li>• تقديم التقارير لمجلس الإدارة</li>
                      <li>• التفاوض وإدارة النزاعات</li>
                      <li>• قيادة وتوجيه الفرق</li>
                    </ul>
                  </div>

                  <div className="p-4 rounded-2xl bg-secondary/40 border border-border space-y-2">
                    <div className="flex items-center gap-1.5 text-cyan-300 font-bold text-xs">
                      <TrendingUp className="w-4 h-4" />
                      <span>4 مهارات رقمية وتحليلية</span>
                    </div>
                    <ul className="text-[11px] text-muted-foreground space-y-1 leading-relaxed">
                      <li>• Excel المتقدم والنمذجة</li>
                      <li>• Power BI ولوحات القيادة</li>
                      <li>• تحليلات تدقيق البيانات</li>
                      <li>• هندسة برومبتات AI الرقابية</li>
                    </ul>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-muted-foreground flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-800 shrink-0" />
                  <span>يمكنك ضبط وتعديل مستواك في كل مهارة بالتفصيل في أي وقت عبر تبويب <strong>"منظومة المهارات الشاملة"</strong>.</span>
                </div>
              </div>
            )}

            {/* Step 5: Plan Mode & Smart Goals Preview */}
            {wizardStep === 5 && (
              <div className="space-y-4">
                <div className="space-y-1">
                  <h4 className="text-base font-black text-foreground">5. حدد نمط الخطة واعتمد أهدافك السنوية الذكية (SMART)</h4>
                  <p className="text-xs text-muted-foreground">
                    اختر ما إذا كنت ترغب في خطة سنوية متكاملة مقسمة على 4 أرباع، أو خطة سريعة مكثفة لمدة 90 يوماً:
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDraftPlanType("annual")}
                    className={cn(
                      "p-4 rounded-2xl border text-right transition-all cursor-pointer space-y-2",
                      draftPlanType === "annual"
                        ? "bg-emerald-500/15 border-emerald-500/60 ring-2 ring-emerald-500/30"
                        : "bg-secondary/30 border-border hover:bg-secondary/50"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-foreground text-xs font-black block">خطة سنوية متكاملة (4 أرباع Q1 - Q4)</strong>
                      <span className="text-xs font-mono font-bold text-emerald-800">12 شهراً</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      تدرج مهني متوازن يغطي التأسيس، الفحص الميداني، المحاكاة القيادية، والاعتماد المهني النهائي.
                    </p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDraftPlanType("90days")}
                    className={cn(
                      "p-4 rounded-2xl border text-right transition-all cursor-pointer space-y-2",
                      draftPlanType === "90days"
                        ? "bg-emerald-500/15 border-emerald-500/60 ring-2 ring-emerald-500/30"
                        : "bg-secondary/30 border-border hover:bg-secondary/50"
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <strong className="text-foreground text-xs font-black block">خطة سريعة مكثفة (Sprint 90 Days)</strong>
                      <span className="text-xs font-mono font-bold text-emerald-800">3 أشهر</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">
                      تركيز فائق السرعة مخصص للاستعداد لمقابلة وظيفية قريبة أو ترقية عاجلة أو امتحان مهني وشيك.
                    </p>
                  </button>
                </div>

                <div className="p-4 rounded-2xl bg-secondary/40 border border-border space-y-2 text-xs">
                  <span className="font-bold text-foreground block">سيقوم النظام بتوليد وتخصيص الأهداف الذكية التالية:</span>
                  <ul className="space-y-1.5 text-muted-foreground text-[11px]">
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-800" />
                      <span>ربط أهدافك ببنك أسئلة STAR ومحاكي الـ Role-play ودراسات الحالة تلقائياً.</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-800" />
                      <span>تحديد مؤشرات أداء قابلة للقياس (KPIs) ونسب إنجاز ومواعيد استحقاق زمنية محددة.</span>
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5 text-emerald-800" />
                      <span>تحديث جاهزيتك على رادار الكفاءات السبع عند إكمال كل نشاط تدريبي داخل المنصة.</span>
                    </li>
                  </ul>
                </div>
              </div>
            )}

            {/* Wizard Navigation Footer */}
            <div className="flex items-center justify-between pt-4 border-t border-border">
              {wizardStep > 1 ? (
                <button
                  type="button"
                  onClick={() => setWizardStep(wizardStep - 1)}
                  className="px-4 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                  <span>السابق</span>
                </button>
              ) : (
                <div />
              )}

              {wizardStep < 5 ? (
                <button
                  type="button"
                  onClick={() => setWizardStep(wizardStep + 1)}
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black text-xs flex items-center gap-1.5 shadow-md shadow-emerald-600/20 cursor-pointer"
                >
                  <span>التالي</span>
                  <ArrowLeft className="w-3.5 h-3.5" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleSaveWizard}
                  className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center gap-2 shadow-lg shadow-emerald-600/30 cursor-pointer"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>اعتماد وحفظ خطة التطوير السنوية</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. PRINT & EXPORT PLAN MODAL */}
      {/* ========================================================================= */}
      {isPrintModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-card border border-border rounded-3xl max-w-3xl w-full p-6 md:p-8 shadow-2xl space-y-6 text-right max-h-[90vh] overflow-y-auto custom-scrollbar" dir="rtl">
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <div className="flex items-center gap-2">
                <Printer className="w-5 h-5 text-emerald-800" />
                <h3 className="text-base font-black text-foreground">
                  التقرير التنفيذي لخطة التطوير السنوية (قابل للطباعة والحفظ كـ PDF)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsPrintModalOpen(false)}
                className="w-8 h-8 rounded-full bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Printable Document Preview */}
            <div className="p-6 rounded-2xl bg-secondary/30 border border-border space-y-5 text-xs text-foreground">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <div>
                  <h2 className="text-xl font-black text-emerald-800">
                    تقرير وثيقة خطة التطوير المهني السنوية (APDP)
                  </h2>
                  <span className="text-xs text-muted-foreground block mt-0.5">
                    المرشح: <strong>{plan.candidateName}</strong> — المستهدف: <strong>{plan.targetJobTitle}</strong>
                  </span>
                </div>
                <div className="text-left font-mono text-[11px] text-muted-foreground">
                  <div>التاريخ: {plan.lastUpdated}</div>
                  <div>نسبة الإنجاز: {overallCalculatedPercent}%</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-xl bg-card border border-border space-y-1">
                  <span className="text-muted-foreground font-bold block text-[11px]">التخصصات المستهدفة:</span>
                  <p className="font-medium">{plan.selectedSpecializations.map(s => SPECIALIZATIONS_DB.find(x => x.id === s)?.titleAr).join(" • ")}</p>
                </div>
                <div className="p-3 rounded-xl bg-card border border-border space-y-1">
                  <span className="text-muted-foreground font-bold block text-[11px]">الشهادات المهنية:</span>
                  <p className="font-mono font-bold text-emerald-800">{plan.selectedCertifications.join(" • ")}</p>
                </div>
              </div>

              <div className="space-y-2">
                <strong className="text-foreground block font-bold text-xs">جدول الأهداف السنوية ومؤشرات القياس (KPIs):</strong>
                <div className="border border-border rounded-xl overflow-hidden">
                  <table className="w-full text-right text-[11px]">
                    <thead className="bg-secondary text-foreground font-bold border-b border-border">
                      <tr>
                        <th className="p-2.5">المرحلة</th>
                        <th className="p-2.5">الهدف الاستراتيجي</th>
                        <th className="p-2.5">مؤشر الإنجاز (KPI)</th>
                        <th className="p-2.5">التقدم</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {plan.goals.map((g) => (
                        <tr key={g.id} className="hover:bg-secondary/20">
                          <td className="p-2.5 font-mono font-bold text-emerald-800">{g.quarter}</td>
                          <td className="p-2.5 font-medium">{g.title}</td>
                          <td className="p-2.5 text-muted-foreground">{g.kpiMetric}</td>
                          <td className="p-2.5 font-mono font-bold">{g.progressPercent}%</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center gap-2 shadow-md cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                <span>طباعة التقرير / حفظ PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. SHARE WITH MENTOR MODAL */}
      {/* ========================================================================= */}
      {isShareModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 text-right" dir="rtl">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4 text-emerald-800" />
                <h3 className="text-sm font-black text-foreground">
                  مشاركة الخطة مع مشرف أو مرشد مهني (Mentor)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setIsShareModalOpen(false)}
                className="w-7 h-7 rounded-full bg-secondary hover:bg-secondary/80 text-muted-foreground hover:text-foreground flex items-center justify-center cursor-pointer"
              >
                ✕
              </button>
            </div>

            <p className="text-xs text-muted-foreground leading-relaxed">
              يمكنك نسخ ملخص خطتك السنوية ورابط المتابعة لمشاركتها مع رئيس المراجعة أو مديرك المباشر أو المشرف الأكاديمي لمتابعة تقدمك ربع السنوي:
            </p>

            <div className="p-3 rounded-xl bg-secondary/50 border border-border text-xs space-y-2">
              <div className="text-[11px] text-muted-foreground">رابط الوصول التفاعلي:</div>
              <div className="p-2 rounded-lg bg-card border border-border font-mono text-[11px] text-foreground truncate select-all">
                {window.location.origin}/interview?tab=annual_plan
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                navigator.clipboard.writeText(`${window.location.origin}/interview?tab=annual_plan`);
                setCopiedLink(true);
                setTimeout(() => setCopiedLink(false), 2500);
              }}
              className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs flex items-center justify-center gap-2 shadow-xs cursor-pointer"
            >
              {copiedLink ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedLink ? "تم نسخ الرابط بنجاح ✓" : "نسخ الرابط لمشاركته"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
