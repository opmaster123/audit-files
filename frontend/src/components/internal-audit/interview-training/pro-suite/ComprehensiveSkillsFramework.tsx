// src/components/interview/ComprehensiveSkillsFramework.tsx
import React, { useState } from "react";
import {
  ShieldCheck,
  Brain,
  TrendingUp,
  Search,
  Star,
  CheckCircle2,
  ArrowLeft,
  Sparkles,
  Layers,
  Award,
  Filter,
  BarChart3,
  Sliders,
  Scale,
  Cpu,
  FileSpreadsheet,
  AlertTriangle
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  SkillItem,
  SkillCategory,
  MASTER_SKILLS_DB,
  CareerDevelopmentPlan,
  saveStoredCareerPlan
} from "@/data/interviewProSuite/careerDevelopmentPlanData";
import { TabMode } from "./proSuiteTypes";

interface ComprehensiveSkillsFrameworkProps {
  plan: CareerDevelopmentPlan;
  onUpdatePlan: (newPlan: CareerDevelopmentPlan) => void;
  onNavigateTab: (tab: TabMode) => void;
}

export function ComprehensiveSkillsFramework({
  plan,
  onUpdatePlan,
  onNavigateTab
}: ComprehensiveSkillsFrameworkProps) {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | "all">("all");
  const [searchQuery, setSearchQuery] = useState("");

  const skillsList = plan.skills && plan.skills.length > 0 ? plan.skills : MASTER_SKILLS_DB;

  // Filter skills
  const filteredSkills = skillsList.filter((sk) => {
    const matchesCat = selectedCategory === "all" || sk.category === selectedCategory;
    const matchesQuery = searchQuery.trim() === "" ||
      sk.nameAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sk.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sk.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sk.standardRef.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  // Calculate scores (1-5 scaled to 0-100%)
  const calculateCategoryAvg = (cat?: SkillCategory) => {
    const subset = cat ? skillsList.filter(s => s.category === cat) : skillsList;
    if (subset.length === 0) return 0;
    const totalProficiency = subset.reduce((acc, s) => acc + s.currentProficiency, 0);
    return Math.round((totalProficiency / (subset.length * 5)) * 100);
  };

  const technicalScore = calculateCategoryAvg("technical");
  const softScore = calculateCategoryAvg("soft_leadership");
  const digitalScore = calculateCategoryAvg("tech_digital");
  const overallSkillsScore = calculateCategoryAvg();

  // Self-rating update handler
  const handleRatingChange = (skillId: string, newProficiency: number) => {
    const updatedSkills = skillsList.map(s => {
      if (s.id !== skillId) return s;
      return { ...s, currentProficiency: newProficiency };
    });

    const updatedPlan: CareerDevelopmentPlan = {
      ...plan,
      skills: updatedSkills,
      lastUpdated: new Date().toISOString().split("T")[0]
    };
    onUpdatePlan(updatedPlan);
    saveStoredCareerPlan(updatedPlan);
  };

  function getLevelTitle(val: number): string {
    switch (val) {
      case 1: return "1. مبتدئ (Foundational)";
      case 2: return "2. ممارس (Practitioner)";
      case 3: return "3. متمكن (Proficient)";
      case 4: return "4. خبير (Advanced / Expert)";
      case 5: return "5. قيادي ومرجعي (Master / Leader)";
      default: return `${val}/5`;
    }
  }

  function getCategoryBadge(cat: SkillCategory) {
    switch (cat) {
      case "technical":
        return { label: "مهارة فنية متخصصة", color: "bg-emerald-500/20 text-emerald-800 border-emerald-500/40" };
      case "soft_leadership":
        return { label: "مهارة قيادية وناعمة", color: "bg-teal-500/20 text-teal-300 border-teal-500/40" };
      case "tech_digital":
        return { label: "مهارة تقنية ورقمية", color: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40" };
    }
  }

  return (
    <div className="space-y-6 font-sans">
      {/* ========================================================================= */}
      {/* 1. HEADER SCORECARD SUMMARY */}
      {/* ========================================================================= */}
      <div className="p-6 md:p-8 rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-950/40 via-card to-background shadow-xl space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-black bg-emerald-500/20 text-emerald-800 border border-emerald-500/30 flex items-center gap-1.5">
                <BarChart3 className="w-3.5 h-3.5" />
                منظومة الكفاءات والمهارات الشاملة (17 مهارة)
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-foreground">
              هيكل المهارات المهنية والتقييم الذاتي والرادار التفاعلي
            </h1>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              تتبع مستواك الحالي مقابل المستوى المستهدف لكل مهارة، واكتشف الفجوات المعرفية واربطها فوراً بالمحاكاة وبنوك الأسئلة.
            </p>
          </div>

          <div className="flex items-center gap-2 self-stretch md:self-auto justify-end">
            <button
              type="button"
              onClick={() => onNavigateTab("readiness")}
              className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black flex items-center gap-2 shadow-md shadow-emerald-600/25 transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <Award className="w-4 h-4" />
              <span>عرض رادار الجاهزية 360°</span>
            </button>
          </div>
        </div>

        {/* 4 Multi-bar Scorecards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {/* Card 1: Overall */}
          <div className="p-4 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
            <span className="text-xs font-bold text-muted-foreground block">متوسط الجاهزية الكلي</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black font-mono text-emerald-800">{overallSkillsScore}%</span>
              <span className="text-[11px] text-muted-foreground">17 مهارة</span>
            </div>
            <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
              <div className="h-full bg-emerald-500 transition-all duration-700" style={{ width: `${overallSkillsScore}%` }} />
            </div>
          </div>

          {/* Card 2: Technical */}
          <div className="p-4 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
            <span className="text-xs font-bold text-muted-foreground block">المهارات الفنية والمعايير</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black font-mono text-foreground">{technicalScore}%</span>
              <span className="text-[11px] text-emerald-800">7 مهارات</span>
            </div>
            <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
              <div className="h-full bg-emerald-500 transition-all duration-700" style={{ width: `${technicalScore}%` }} />
            </div>
          </div>

          {/* Card 3: Soft & Leadership */}
          <div className="p-4 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
            <span className="text-xs font-bold text-muted-foreground block">المهارات الناعمة والقيادية</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black font-mono text-foreground">{softScore}%</span>
              <span className="text-[11px] text-teal-300">6 مهارات</span>
            </div>
            <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
              <div className="h-full bg-teal-400 transition-all duration-700" style={{ width: `${softScore}%` }} />
            </div>
          </div>

          {/* Card 4: Tech & Digital */}
          <div className="p-4 rounded-2xl bg-card border border-border space-y-2 shadow-xs">
            <span className="text-xs font-bold text-muted-foreground block">المهارات التقنية والرقمية</span>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl font-black font-mono text-foreground">{digitalScore}%</span>
              <span className="text-[11px] text-cyan-300">4 مهارات</span>
            </div>
            <div className="w-full h-2 rounded-full bg-secondary overflow-hidden">
              <div className="h-full bg-cyan-400 transition-all duration-700" style={{ width: `${digitalScore}%` }} />
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. FILTER & SEARCH CONTROLS */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-3 rounded-2xl bg-card border border-border">
        {/* Category Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto max-w-full custom-scrollbar w-full sm:w-auto">
          {[
            { id: "all", label: "جميع المهارات (17)", icon: Layers },
            { id: "technical", label: "فنية تخصصية (7)", icon: ShieldCheck },
            { id: "soft_leadership", label: "ناعمة وقيادية (6)", icon: Brain },
            { id: "tech_digital", label: "تقنية ورقمية (4)", icon: TrendingUp },
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = selectedCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setSelectedCategory(tab.id as SkillCategory | "all")}
                className={cn(
                  "px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all whitespace-nowrap cursor-pointer",
                  isSelected
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                )}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Search Input */}
        <div className="relative w-full sm:w-72">
          <Search className="w-3.5 h-3.5 absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="بحث بالمعيار أو اسم المهارة..."
            className="w-full pl-3 pr-8 py-1.5 rounded-xl bg-secondary/40 border border-border text-foreground text-xs focus:outline-hidden focus:border-emerald-500"
          />
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. SKILLS GRID WITH INTERACTIVE SELF-RATING */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredSkills.map((skill) => {
          const badge = getCategoryBadge(skill.category);
          const gap = skill.targetProficiency - skill.currentProficiency;

          return (
            <div
              key={skill.id}
              className="p-5 rounded-2xl bg-card border border-border hover:border-emerald-500/40 transition-all duration-300 shadow-xs flex flex-col justify-between gap-4 group"
            >
              <div className="space-y-3">
                {/* Header & Badges */}
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <span className={cn("px-2.5 py-0.5 rounded-md text-[10px] font-bold border", badge.color)}>
                    {badge.label}
                  </span>

                  <span className="text-[11px] font-mono text-muted-foreground bg-secondary px-2 py-0.5 rounded-md border border-border">
                    {skill.standardRef}
                  </span>
                </div>

                {/* Skill Title & Subtitle */}
                <div>
                  <h3 className="text-base font-black text-foreground group-hover:text-emerald-800 transition-colors">
                    {skill.nameAr}
                  </h3>
                  <span className="text-[11px] text-muted-foreground font-mono block">
                    {skill.nameEn}
                  </span>
                  <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                {/* Learning Outputs Pills */}
                <div className="space-y-1">
                  <span className="text-[10px] text-muted-foreground font-bold block">مخرجات الإتقان المستهدفة:</span>
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {skill.learningOutputs.map((out, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-md bg-secondary text-foreground text-[10px] font-medium border border-border"
                      >
                        ✓ {out}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Interactive Rating & Action Link */}
              <div className="pt-3 border-t border-border space-y-3">
                {/* 5-Level Interactive Self-Rating Buttons */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-muted-foreground text-[11px]">التقييم الذاتي الحالي:</span>
                    <strong className="text-emerald-800 font-bold text-xs font-mono">
                      {getLevelTitle(skill.currentProficiency)}
                    </strong>
                  </div>

                  <div className="grid grid-cols-5 gap-1.5">
                    {[1, 2, 3, 4, 5].map((lvl) => {
                      const isActive = lvl <= skill.currentProficiency;
                      const isTarget = lvl === skill.targetProficiency;
                      return (
                        <button
                          key={lvl}
                          type="button"
                          onClick={() => handleRatingChange(skill.id, lvl)}
                          className={cn(
                            "py-1.5 rounded-lg text-xs font-bold font-mono transition-all border cursor-pointer flex flex-col items-center justify-center relative",
                            isActive
                              ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                              : "bg-secondary text-muted-foreground border-border hover:border-emerald-500/40 hover:text-foreground"
                          )}
                          title={`تحديد المستوى كـ ${getLevelTitle(lvl)}`}
                        >
                          <span>{lvl}</span>
                          {isTarget && (
                            <span className="absolute -top-1 -right-1 w-2 h-2 rounded-full bg-amber-400 ring-1 ring-background" title="المستوى المستهدف" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-muted-foreground pt-0.5">
                    <span>مبتدئ</span>
                    <span className="text-amber-400 font-bold font-mono">
                      المستهدف: {skill.targetProficiency}/5 {gap > 0 ? `(فجوة: ${gap} مستويات)` : "(تم تحقيق الهدف ✓)"}
                    </span>
                    <span>قيادي</span>
                  </div>
                </div>

                {/* Direct Action Shortcut to the Platform's Tool */}
                <button
                  type="button"
                  onClick={() => onNavigateTab(skill.linkedToolTab as TabMode)}
                  className="w-full py-2 px-3 rounded-xl bg-secondary hover:bg-emerald-500/15 text-foreground hover:text-emerald-800 border border-border hover:border-emerald-500/30 text-xs font-bold flex items-center justify-between transition-all cursor-pointer group/link"
                >
                  <span className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-800" />
                    <span>ممارسة وتطوير هذه المهارة في المنصة</span>
                  </span>
                  <ArrowLeft className="w-3.5 h-3.5 group-hover/link:-translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
