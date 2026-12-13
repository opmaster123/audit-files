// src/components/interview/CaseStudySimulator.tsx
// Interactive Case Study Solving, Financial/Audit Scenario Simulator & Model Solution Analyzer

import React, { useState, useEffect } from "react";
import {
  FileText, Clock, CheckCircle2, AlertTriangle, Lightbulb,
  Sparkles, RotateCcw, Target, ShieldCheck, TrendingUp,
  BrainCircuit, Search, ChevronRight, Copy, Check, Award,
  Layers, Play, Filter, Sparkle, ExternalLink, BookOpen, ShieldAlert
} from "lucide-react";
import {
  SPECIALIZED_CASE_STUDIES,
  SPECIALIZED_CAREER_TRACKS,
  type CaseStudyScenario,
  type TrackCategory,
  type SeniorityLevel
} from "@/data/interviewProSuite/specializedInterviewTracksData";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface Props {
  initialTrack?: TrackCategory;
  onStartSimulation?: (topic: string, trackId: TrackCategory) => void;
}

export const CaseStudySimulator: React.FC<Props> = ({ 
  initialTrack, 
  onStartSimulation 
}) => {
  const [selectedTrackFilter, setSelectedTrackFilter] = useState<TrackCategory | "all">(initialTrack || "all");
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<SeniorityLevel | "all">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCaseId, setSelectedCaseId] = useState<string>(SPECIALIZED_CASE_STUDIES[0]?.id || "");
  
  // Notes per case saved in localStorage
  const [candidateNotes, setCandidateNotes] = useState<string>("");
  const [showSolution, setShowSolution] = useState<boolean>(false);
  const [timerSeconds, setTimerSeconds] = useState<number>(1800); // 30 minutes default
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [copiedSolution, setCopiedSolution] = useState<boolean>(false);

  // Sync initialTrack if it changes
  useEffect(() => {
    if (initialTrack) {
      setSelectedTrackFilter(initialTrack);
    }
  }, [initialTrack]);

  // Filtered cases
  const filteredCases = SPECIALIZED_CASE_STUDIES.filter((c) => {
    const matchesTrack = selectedTrackFilter === "all" || (c.trackId || c.track) === selectedTrackFilter;
    const matchesLevel = selectedLevelFilter === "all" || c.level === selectedLevelFilter;
    const matchesQuery = 
      searchQuery.trim() === "" ||
      c.titleAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.brief.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.problemStatement.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.industry.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTrack && matchesLevel && matchesQuery;
  });

  // Current active case
  const activeCase: CaseStudyScenario = 
    SPECIALIZED_CASE_STUDIES.find(c => c.id === selectedCaseId) || 
    filteredCases[0] || 
    SPECIALIZED_CASE_STUDIES[0];

  // Load notes from localStorage when switching case
  useEffect(() => {
    if (activeCase?.id) {
      const saved = localStorage.getItem(`case_notes_${activeCase.id}`);
      setCandidateNotes(saved || "");
      setShowSolution(false);
    }
  }, [activeCase?.id]);

  // Save notes to localStorage
  const handleNotesChange = (text: string) => {
    setCandidateNotes(text);
    if (activeCase?.id) {
      localStorage.setItem(`case_notes_${activeCase.id}`, text);
    }
  };

  // Timer logic
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds(prev => prev - 1);
      }, 1000);
    } else if (timerSeconds === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      toast.warning("انتهى وقت حل الحالة (30 دقيقة)!");
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds]);

  const formatTime = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    return `${mins.toString().padStart(2, "0")}:${remainingSecs.toString().padStart(2, "0")}`;
  };

  const handleStartTimer = () => {
    setIsTimerRunning(true);
    toast.info("بدأ توقيت حل دراسة الحالة (30 دقيقة)");
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setTimerSeconds(1800);
    toast.info("تمت إعادة ضبط المؤقت إلى 30 دقيقة");
  };

  const handleCopySolution = () => {
    if (!activeCase) return;
    const text = `دراسة حالة: ${activeCase.titleAr} (${activeCase.titleEn})\nالقطاع: ${activeCase.industry} | المستوى: ${activeCase.level}\n\nتشخيص الحالة والسبب الجذري:\n${activeCase.modelSolution.diagnosis}\n\nالإجراءات التصحيحية والتنفيذية:\n${activeCase.modelSolution.recommendedActions.map((a, i) => `${i + 1}. ${a}`).join("\n")}\n\nخلاصة المجلس والقيادة:\n${activeCase.modelSolution.boardOrExecutiveTakeaway}`;
    navigator.clipboard.writeText(text);
    setCopiedSolution(true);
    toast.success("تم نسخ الحل النموذجي إلى الحافظة!");
    setTimeout(() => setCopiedSolution(false), 2000);
  };

  const getTrackBadgeColor = (trackId: TrackCategory) => {
    switch (trackId) {
      case "cybersecurity": return "bg-rose-500/10 text-rose-800 border-rose-500/20";
      case "internal_audit": return "bg-emerald-500/10 text-emerald-800 border-emerald-500/20";
      case "governance_grc": return "bg-indigo-500/10 text-indigo-800 border-indigo-500/20";
      case "financial_analysis": return "bg-cyan-500/10 text-cyan-800 border-cyan-500/20";
      case "executive_leadership": return "bg-purple-500/10 text-purple-800 border-purple-500/20";
      case "it_audit": return "bg-purple-500/10 text-purple-800 border-purple-500/20";
      case "risk_management": return "bg-orange-500/10 text-orange-800 border-orange-500/20";
      case "finance_accounting": return "bg-teal-500/10 text-teal-800 border-teal-500/20";
      default: return "bg-secondary text-foreground border-border";
    }
  };

  const getLevelBadgeText = (level: SeniorityLevel) => {
    switch (level) {
      case "junior": return "مبتدئ / محلل (Junior)";
      case "senior": return "أخصائي أول (Senior)";
      case "manager": return "مدير إدارة (Manager)";
      case "executive": return "قيادي تنفيذي (C-Suite)";
    }
  };

  return (
    <div className="space-y-6 text-right font-sans" dir="rtl">
      
      {/* Header & Overview Card */}
      <div className="bg-card text-card-foreground rounded-3xl border border-border p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-6">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="p-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-md shadow-emerald-600/20">
                <Target className="h-6 w-6" />
              </span>
              <div>
                <h2 className="text-xl sm:text-2xl font-black text-foreground">
                  مختبر دراسات الحالة الواقعية المعمقة (Executive Case Studies Lab)
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                  16 حالة عملية مستوحاة من كبرى مكاتب المراجعة الأربعة (Big 4) ولجان المراجعة والمجالس الإدارية
                </p>
              </div>
            </div>
          </div>

          {/* Countdown Timer Widget */}
          <div className="flex items-center gap-3 bg-secondary/80 p-3 rounded-2xl border border-border">
            <div className="flex items-center gap-2 text-xs font-bold text-foreground pr-1">
              <Clock className={cn("h-4 w-4", isTimerRunning ? "text-amber-600 animate-pulse" : "text-muted-foreground")} />
              <span>مؤقت الجلسة:</span>
              <span className="font-mono text-base font-black text-foreground px-2.5 py-0.5 bg-card rounded-lg border border-border shadow-xs">
                {formatTime(timerSeconds)}
              </span>
            </div>

            {!isTimerRunning ? (
              <button
                onClick={handleStartTimer}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-black hover:scale-105 active:scale-95 transition-all shadow-xs cursor-pointer flex items-center gap-1.5"
              >
                <Play className="h-3 w-3 fill-current" />
                بدء التوقيت
              </button>
            ) : (
              <button
                onClick={() => setIsTimerRunning(false)}
                className="px-3.5 py-1.5 rounded-xl bg-amber-500/20 text-amber-900 text-xs font-bold hover:bg-amber-500/30 transition-all cursor-pointer"
              >
                إيقاف مؤقت
              </button>
            )}

            <button
              onClick={handleResetTimer}
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground transition-colors cursor-pointer"
              title="إعادة ضبط (30 دقيقة)"
            >
              <RotateCcw className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Filters Bar: Track Tabs + Seniority + Search */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            
            {/* Track Selector */}
            <div className="flex flex-wrap gap-1.5 bg-secondary/60 p-1.5 rounded-2xl border border-border">
              <button
                onClick={() => setSelectedTrackFilter("all")}
                className={cn(
                  "px-3.5 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer",
                  selectedTrackFilter === "all"
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-xs"
                    : "text-muted-foreground hover:text-foreground hover:bg-card"
                )}
              >
                جميع الأقسام ({SPECIALIZED_CASE_STUDIES.length})
              </button>

              {SPECIALIZED_CAREER_TRACKS.map((t) => {
                const count = SPECIALIZED_CASE_STUDIES.filter(c => (c.trackId || c.track) === t.id).length;
                const isSelected = selectedTrackFilter === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setSelectedTrackFilter(t.id)}
                    className={cn(
                      "px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5",
                      isSelected
                        ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-xs"
                        : "text-muted-foreground hover:text-foreground hover:bg-card"
                    )}
                  >
                    <span>{t.titleAr.split(" (")[0]}</span>
                    <span className={cn(
                      "px-1.5 py-0.2 rounded-full text-[10px] font-mono",
                      isSelected ? "bg-white/20 text-white" : "bg-muted text-muted-foreground"
                    )}>
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Seniority Filter */}
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold text-muted-foreground flex items-center gap-1">
                <Filter className="h-3.5 w-3.5" />
                المستوى:
              </span>
              <select
                value={selectedLevelFilter}
                onChange={(e) => setSelectedLevelFilter(e.target.value as SeniorityLevel | "all")}
                className="bg-secondary text-foreground text-xs font-bold px-3 py-1.5 rounded-xl border border-border focus:outline-hidden focus:ring-1 focus:ring-emerald-500 cursor-pointer"
              >
                <option value="all">كل المستويات</option>
                <option value="junior">مبتدئ / Junior</option>
                <option value="senior">أخصائي أول / Senior</option>
                <option value="manager">مدير إدارة / Manager</option>
                <option value="executive">قيادي تنفيذي / Executive</option>
              </select>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative">
            <Search className="h-4 w-4 absolute right-3.5 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث بالاسم، القطاع، نوع الاحتيال، أو المعيار المحاسبي (مثال: احتيال المشتريات، IFRS 15، أزمة سيولة، تعثر الديون)..."
              className="w-full pl-4 pr-10 py-2.5 rounded-2xl bg-secondary/50 border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>
        </div>

        {/* Case Studies Quick Selector Carousel/Grid */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>قائمة الحالات المتاحة ({filteredCases.length} حالة):</span>
            <span>اضغط على أي حالة لعرض تفاصيلها وبياناتها المالية</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {filteredCases.map((c) => {
              const isSelected = c.id === (activeCase?.id || "");
              return (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelectedCaseId(c.id);
                    setShowSolution(false);
                  }}
                  className={cn(
                    "p-3.5 rounded-2xl text-right transition-all duration-200 border cursor-pointer flex flex-col justify-between gap-2.5",
                    isSelected
                      ? "bg-emerald-500/10 border-emerald-500 text-foreground shadow-sm ring-2 ring-emerald-500/30 scale-[1.01]"
                      : "bg-secondary/40 border-border hover:bg-secondary/80 text-muted-foreground hover:text-foreground"
                  )}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-1">
                      <span className={cn("px-2 py-0.5 rounded-full text-[10px] font-bold border", getTrackBadgeColor(c.trackId || c.track))}>
                        {c.industry}
                      </span>
                      <span className="text-[10px] font-mono text-muted-foreground font-bold">
                        {c.level.toUpperCase()}
                      </span>
                    </div>
                    <h4 className="text-xs font-black text-foreground line-clamp-1">{c.titleAr}</h4>
                    <p className="text-[10px] text-muted-foreground font-data line-clamp-1">{c.titleEn}</p>
                  </div>

                  <div className="flex items-center justify-between text-[10px] font-medium text-muted-foreground border-t border-border/50 pt-2">
                    <span className="flex items-center gap-1 text-emerald-700 font-bold">
                      <FileText className="h-3 w-3" />
                      {c.guidingQuestions.length} أسئلة توجيهية
                    </span>
                    <span className="font-data">30 دقيقة</span>
                  </div>
                </button>
              );
            })}
          </div>

          {filteredCases.length === 0 && (
            <div className="text-center py-8 bg-secondary/30 rounded-2xl border border-dashed border-border text-muted-foreground text-xs font-medium">
              لا توجد حالات تطابق معايير البحث الحالية. يرجى تغيير خيارات الفلترة أو البحث.
            </div>
          )}
        </div>
      </div>

      {/* Active Case Workspace */}
      {activeCase && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left 7 Columns: Scenario Details, Problem & Data */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-card text-card-foreground rounded-3xl border border-border p-6 sm:p-8 shadow-xs space-y-6">
              
              {/* Header Badges */}
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border pb-5">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1">
                    <span className={cn("px-2.5 py-0.5 rounded-full text-xs font-bold border", getTrackBadgeColor(activeCase.trackId || activeCase.track))}>
                      القطاع: {activeCase.industry}
                    </span>
                    <Badge variant="outline" className="text-xs font-bold text-muted-foreground border-border">
                      {getLevelBadgeText(activeCase.level)}
                    </Badge>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-foreground">{activeCase.titleAr}</h3>
                  <p className="text-xs text-muted-foreground font-data">{activeCase.titleEn}</p>
                </div>

                {onStartSimulation && (
                  <button
                    onClick={() => onStartSimulation(activeCase.titleAr, activeCase.track)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-black hover:scale-105 transition-all shadow-xs cursor-pointer"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    محاكاة مع الذكاء الاصطناعي
                  </button>
                )}
              </div>

              {/* Brief & Context */}
              <div className="space-y-4 text-xs leading-relaxed">
                <div className="bg-secondary/60 p-4 rounded-2xl border border-border space-y-1.5">
                  <span className="font-bold text-foreground block text-xs flex items-center gap-1.5">
                    <BookOpen className="h-4 w-4 text-emerald-600" />
                    سياق الحالة والبيئة التشغيلية:
                  </span>
                  <p className="text-muted-foreground leading-relaxed">{activeCase.brief}</p>
                </div>

                {/* Financial/Audit Data Snippets */}
                {activeCase.financialDataSnippet && activeCase.financialDataSnippet.length > 0 && (
                  <div className="space-y-2.5">
                    <span className="font-bold text-foreground block text-xs flex items-center gap-1.5">
                      <TrendingUp className="h-4 w-4 text-teal-600" />
                      المؤشرات والبيانات الرقمية المرصودة (Financial & Audit Evidence):
                    </span>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {activeCase.financialDataSnippet.map((data, idx) => (
                        <div key={idx} className="bg-emerald-500/10 p-3 rounded-2xl border border-emerald-500/20 text-center space-y-1 shadow-2xs">
                          <span className="text-[11px] text-emerald-900 font-bold block truncate">{data.label}</span>
                          <span className="text-xs sm:text-sm font-black text-emerald-950 font-mono block">{data.value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Problem Statement & Dilemma */}
                <div className="bg-rose-500/10 p-4 sm:p-5 rounded-2xl border border-rose-500/25 space-y-2">
                  <span className="font-black text-rose-900 flex items-center gap-2 text-xs sm:text-sm">
                    <ShieldAlert className="h-4 w-4 text-rose-600 shrink-0" />
                    المعضلة وموقف أصحاب المصلحة (The Core Dilemma):
                  </span>
                  <p className="text-rose-950 font-medium leading-relaxed">{activeCase.problemStatement}</p>
                </div>

                {/* Guiding Questions */}
                <div className="space-y-2.5 pt-2">
                  <span className="font-bold text-foreground block text-xs flex items-center gap-1.5">
                    <Target className="h-4 w-4 text-primary" />
                    الأسئلة المطلوب الإجابة عنها أمام لجنة المقابلة:
                  </span>
                  <div className="space-y-2">
                    {activeCase.guidingQuestions.map((q, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 bg-secondary/60 p-3 rounded-2xl border border-border text-foreground text-xs font-medium">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/20 text-primary text-[10px] font-black mt-0.5">
                          {idx + 1}
                        </span>
                        <span className="leading-relaxed">{q}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right 5 Columns: Candidate Scratchpad & Benchmark Model Solution */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Candidate Draft Notes */}
            <div className="bg-card text-card-foreground rounded-3xl border border-border p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-black text-foreground flex items-center gap-1.5">
                  <BrainCircuit className="h-4 w-4 text-emerald-600" />
                  مسودة تحليلك للحالة (STAR Notes)
                </h3>
                <span className="text-[10px] text-muted-foreground font-mono bg-secondary px-2 py-0.5 rounded-md border border-border">
                  حفظ تلقائي
                </span>
              </div>

              <textarea
                value={candidateNotes}
                onChange={(e) => handleNotesChange(e.target.value)}
                placeholder="اكتب هنا هيكل تشخيصك، الأدلة التي ستطلبها، الإجراءات الفورية، والتوصية الاستراتيجية وفق نموذج STAR..."
                rows={9}
                className="w-full p-3.5 rounded-2xl bg-secondary/50 border border-border text-xs text-foreground placeholder:text-muted-foreground focus:outline-hidden focus:ring-2 focus:ring-emerald-500/30 leading-relaxed custom-scrollbar font-sans"
              />

              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setShowSolution(!showSolution);
                    if (!showSolution) toast.success("تم فتح نموذج الحل والتحليل القيادي!");
                  }}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-2xl font-black text-xs transition-all cursor-pointer shadow-xs",
                    showSolution
                      ? "bg-secondary text-foreground hover:bg-secondary/80 border border-border"
                      : "bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:scale-[1.02] active:scale-98 shadow-emerald-600/20"
                  )}
                >
                  <Lightbulb className="h-4 w-4 text-amber-300" />
                  {showSolution ? "إخفاء الحل النموذجي" : "كشف الحل والمقارنة النموذجية"}
                </button>
              </div>
            </div>

            {/* Model Solution Revealed */}
            {showSolution && (
              <div className="bg-gradient-to-br from-emerald-500/10 via-teal-500/10 to-card rounded-3xl border border-emerald-500/30 p-6 shadow-xs space-y-5 animate-in fade-in slide-in-from-top-2 duration-300">
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <span className="text-xs font-black text-emerald-950 flex items-center gap-1.5">
                    <Award className="h-4 w-4 text-emerald-600" />
                    الحل النموذجي المعتمد (Benchmark Answer)
                  </span>
                  <button
                    onClick={handleCopySolution}
                    className="p-1.5 rounded-xl bg-card/90 border border-emerald-500/30 text-emerald-800 hover:bg-card text-xs font-bold flex items-center gap-1 shadow-2xs cursor-pointer"
                  >
                    {copiedSolution ? <Check className="h-3 w-3 text-emerald-600" /> : <Copy className="h-3 w-3" />}
                    <span>{copiedSolution ? "تم النسخ" : "نسخ الحل"}</span>
                  </button>
                </div>

                <div className="space-y-4 text-xs leading-relaxed">
                  <div>
                    <span className="font-black text-foreground block text-xs mb-1.5 flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
                      1. التشخيص الدقيق والفجوات الجوهرية (Diagnosis):
                    </span>
                    <p className="text-muted-foreground bg-card/90 p-3 rounded-2xl border border-emerald-500/20 leading-relaxed font-medium">
                      {activeCase.modelSolution.diagnosis}
                    </p>
                  </div>

                  <div>
                    <span className="font-black text-foreground block text-xs mb-1.5 flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5 text-teal-600" />
                      2. الإجراءات التصحيحية والتنفيذية الموصى بها:
                    </span>
                    <div className="space-y-1.5">
                      {activeCase.modelSolution.recommendedActions.map((act, idx) => (
                        <div key={idx} className="flex items-start gap-2 bg-card/90 p-2.5 rounded-xl border border-emerald-500/20 text-foreground font-medium">
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{act}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-card/95 p-3.5 rounded-2xl border border-emerald-500/30 space-y-1">
                    <span className="font-black text-emerald-900 block text-xs flex items-center gap-1">
                      <Award className="h-3.5 w-3.5 text-amber-500" />
                      3. رسالة ورؤية مجلس الإدارة والقيادة (Executive Takeaway):
                    </span>
                    <p className="text-foreground font-semibold italic text-xs leading-relaxed">
                      "{activeCase.modelSolution.boardOrExecutiveTakeaway}"
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
};
