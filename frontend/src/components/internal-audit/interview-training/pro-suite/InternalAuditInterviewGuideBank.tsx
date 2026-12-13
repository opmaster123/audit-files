import React, { useEffect, useState } from "react";
import { 
  ShieldCheck, 
  Target, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  AlertTriangle, 
  BookOpen, 
  FileText, 
  HelpCircle, 
  Search, 
  Filter, 
  Check, 
  RotateCcw, 
  Award, 
  Briefcase, 
  Scale, 
  Brain, 
  Sliders, 
  Zap, 
  ChevronDown, 
  ChevronUp, 
  Printer, 
  Copy, 
  ArrowRight, 
  Clock, 
  UserCheck, 
  FileSpreadsheet, 
  Layers, 
  Flame, 
  ShieldAlert, 
  Building, 
  Compass, 
  ListCheck, 
  Bookmark,
  Share2,
  CheckSquare,
  BarChart3
} from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  INTERNAL_AUDIT_QUESTIONS_BANK, 
  InternalAuditQuestion, 
  COMPETENCIES_LIST, 
  QUICK_SELECTION_MATRIX, 
  DISQUALIFICATION_CONDITIONS, 
  POST_HIRE_PLAN, 
  GLOSSARY_TERMS, 
  WRITTEN_CASE_SCENARIO,
  AuditSeniority,
  QuestionOption
} from "@/data/interviewProSuite/internalAuditInterviewMasterData";

export type GuideActiveTab = 
  | "questions" 
  | "quick_matrix" 
  | "methodology" 
  | "scoring_decision" 
  | "written_case" 
  | "glossary_checklists";

const GUIDE_BANK_STORAGE_KEY = "khutta_interview_guide_bank_v1";

interface SavedGuideBankState {
  selectedAnswers?: Record<number, string>;
  candidateNotes?: Record<number, string>;
  assignedScores?: Record<number, number>;
  bookmarkedQuestions?: number[];
  candidateName?: string;
  targetPosition?: string;
  targetLevel?: "junior" | "senior" | "manager" | "cae";
  evaluatorName?: string;
  competencyScores?: Record<string, number>;
  disqualificationFlags?: number[];
  committeeDecision?: "hire" | "conditional" | "reject";
  decisionReason?: string;
  writtenAnswers?: {
    criteria: string;
    condition: string;
    cause: string;
    effect: string;
    recommendations: string;
    skepticism: string;
  };
  checkedItems?: Record<string, boolean>;
}

function loadSavedGuideState(): SavedGuideBankState {
  try {
    const raw = localStorage.getItem(GUIDE_BANK_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

interface InternalAuditInterviewGuideBankProps {
  onStartAiSimulation?: (questionTitle: string, questionPrompt: string) => void;
  onStartSimulation?: (questionText: string) => void;
  onBackToMain?: () => void;
  initialSeniorityLevel?: "junior" | "senior" | "manager" | "cae";
}

export const InternalAuditInterviewGuideBank: React.FC<InternalAuditInterviewGuideBankProps> = ({
  onStartAiSimulation,
  onBackToMain,
  initialSeniorityLevel,
}) => {
  const [initialSaved] = useState<SavedGuideBankState>(() => loadSavedGuideState());
  const [activeGuideTab, setActiveGuideTab] = useState<GuideActiveTab>("questions");
  const [selectedLevelFilter, setSelectedLevelFilter] = useState<AuditSeniority | "all">("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedCompetencyFilter, setSelectedCompetencyFilter] = useState<string>("all");
  const [expandedQuestionId, setExpandedQuestionId] = useState<number | null>(1);

  // Candidate interactive response state (persisted)
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>(
    () => initialSaved.selectedAnswers || {}
  );
  const [candidateNotes, setCandidateNotes] = useState<Record<number, string>>(
    () => initialSaved.candidateNotes || {}
  );
  const [assignedScores, setAssignedScores] = useState<Record<number, number>>(
    () => initialSaved.assignedScores || {}
  );
  const [bookmarkedQuestions, setBookmarkedQuestions] = useState<number[]>(
    () => initialSaved.bookmarkedQuestions || []
  );
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Scoring form state (الملحق أ و ب)
  const [candidateName, setCandidateName] = useState<string>(
    () => initialSaved.candidateName ?? ""
  );
  const [targetPosition, setTargetPosition] = useState<string>(
    () => initialSaved.targetPosition || "مراجع داخلي"
  );
  const [targetLevel, setTargetLevel] = useState<"junior" | "senior" | "manager" | "cae">(
    () => initialSaved.targetLevel || initialSeniorityLevel || "senior"
  );
  const [evaluatorName, setEvaluatorName] = useState<string>(
    () => initialSaved.evaluatorName || "لجنة التوظيف الرقابي"
  );
  const [evaluatorNotes, setEvaluatorNotes] = useState<Record<string, string>>({});
  const [competencyScores, setCompetencyScores] = useState<Record<string, number>>(
    () =>
      initialSaved.competencyScores || {
        "ك1": 4.0,
        "ك2": 3.5,
        "ك3": 4.5,
        "ك4": 3.5,
        "ك5": 3.5,
        "ك6": 4.0,
      }
  );
  const [disqualificationFlags, setDisqualificationFlags] = useState<number[]>(
    () => initialSaved.disqualificationFlags || []
  );
  const [committeeDecision, setCommitteeDecision] = useState<"hire" | "conditional" | "reject">(
    () => initialSaved.committeeDecision || "hire"
  );
  const [decisionReason, setDecisionReason] = useState<string>(
    () =>
      initialSaved.decisionReason ||
      "ملخص التقييم الموضوعي: يتمتع المرشح بكفاءة فنية وشجاعة مهنية وفهم سليم للمعايير الدولية 2024 مع قدرة على تحليل السبب الجذري."
  );

  // Written case state (الملحق ج)
  const [writtenAnswers, setWrittenAnswers] = useState(
    () =>
      initialSaved.writtenAnswers || {
        criteria: "",
        condition: "",
        cause: "",
        effect: "",
        recommendations: "",
        skepticism: "",
      }
  );
  const [showWrittenModelAnswer, setShowWrittenModelAnswer] = useState(false);

  // Glossary filter
  const [glossarySearch, setGlossarySearch] = useState("");
  const [glossaryCategory, setGlossaryCategory] = useState<string>("all");

  // Checklists state (الملحق هـ)
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>(
    () => initialSaved.checkedItems || {}
  );

  useEffect(() => {
    try {
      const payload: SavedGuideBankState = {
        selectedAnswers,
        candidateNotes,
        assignedScores,
        bookmarkedQuestions,
        candidateName,
        targetPosition,
        targetLevel,
        evaluatorName,
        competencyScores,
        disqualificationFlags,
        committeeDecision,
        decisionReason,
        writtenAnswers,
        checkedItems,
      };
      localStorage.setItem(GUIDE_BANK_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // ignore storage quota errors
    }
  }, [
    selectedAnswers,
    candidateNotes,
    assignedScores,
    bookmarkedQuestions,
    candidateName,
    targetPosition,
    targetLevel,
    evaluatorName,
    competencyScores,
    disqualificationFlags,
    committeeDecision,
    decisionReason,
    writtenAnswers,
    checkedItems,
  ]);

  const toggleChecklist = (id: string) => {
    setCheckedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleBookmark = (id: number) => {
    setBookmarkedQuestions(prev => 
      prev.includes(id) ? prev.filter(qId => qId !== id) : [...prev, id]
    );
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  // Filter questions
  const filteredQuestions = INTERNAL_AUDIT_QUESTIONS_BANK.filter(q => {
    const matchesLevel = selectedLevelFilter === "all" || q.level === selectedLevelFilter;
    const matchesCompetency = selectedCompetencyFilter === "all" || q.competencies.includes(selectedCompetencyFilter);
    const matchesSearch = searchQuery.trim() === "" ||
      q.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.mainQuestion.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.standardsRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.caseStudy.scenario.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesLevel && matchesCompetency && matchesSearch;
  });

  // Calculate Weighted Score
  const calculateWeightedTotal = () => {
    let total = 0;
    COMPETENCIES_LIST.forEach(comp => {
      const weight = comp.weights[targetLevel];
      const score = competencyScores[comp.code] || 3.0;
      total += (score * weight);
    });
    return (total / 100).toFixed(2);
  };

  const currentWeightedScore = parseFloat(calculateWeightedTotal());
  const minRequiredScore = targetLevel === "junior" ? 3.0 : targetLevel === "senior" ? 3.5 : targetLevel === "manager" ? 4.0 : 4.25;
  const isPassedScore = currentWeightedScore >= minRequiredScore;
  const isDisqualified = disqualificationFlags.length > 0;

  // Critical conditions check
  const checkCriticalConditions = () => {
    const k3 = competencyScores["ك3"] || 0;
    const k2 = competencyScores["ك2"] || 0;
    const k4 = competencyScores["ك4"] || 0;
    const k5 = competencyScores["ك5"] || 0;

    if (targetLevel === "junior" && k3 < 3.0) return "شرط ك3 غير مستوفٍ (أقل من 3.0)";
    if (targetLevel === "senior" && (k2 < 3.5 || k3 < 3.5)) return "شرط ك2 أو ك3 غير مستوفٍ (أقل من 3.5)";
    if (targetLevel === "manager" && (k3 < 4.0 || k4 < 4.0 || k5 < 4.0)) return "شرط ك3 أو ك4 أو ك5 غير مستوفٍ (أقل من 4.0)";
    if (targetLevel === "cae" && (k3 < 4.5 || k1ScoreLow())) return "شرط رئيس المراجعة غير مستوفٍ (ك3 < 4.5 أو كفاءة < 4.0)";
    return "مستوفٍ لكافة الشروط الحرجة";
  };

  const k1ScoreLow = () => Object.values(competencyScores).some(s => s < 4.0);

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. MASTER HEADER BANNER */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-br from-slate-900 via-emerald-950 to-slate-900 rounded-3xl p-6 sm:p-8 text-white border border-emerald-500/30 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-teal-500/10 rounded-full blur-2xl -ml-16 -mb-16 pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-3 py-1 bg-emerald-500/20 text-emerald-300 rounded-full text-xs font-bold border border-emerald-500/40 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> المعايير العالمية للمراجعة الداخلية 2024
              </span>
              <span className="px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full text-xs font-bold border border-amber-500/40">
                سارية من 9 يناير 2025 📜
              </span>
              <span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-xs font-bold border border-blue-500/40">
                إصدار لجان التوظيف • سبتمبر 2026
              </span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              دليل المقابلات الوظيفية في مهنة <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-teal-300 to-emerald-200">المراجعة الداخلية</span>
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
              إطار عملي متكامل لاختيار المراجعين الداخليين وتقييمهم، يغطي 4 مستويات وظيفية (من المبتدئ إلى رئيس المراجعة)، 26 سؤالاً رئيسياً مع خيارات إجابة تفاعلية، وتصحيح فوري مع الإجابات النموذجية، ومؤشرات القبول والرفض، ومحاور تخصصية في الاحتيال والأمن السيبراني والذكاء الاصطناعي.
            </p>
          </div>

          {/* Quick Metrics Cards */}
          <div className="grid grid-cols-2 gap-3 shrink-0 w-full md:w-auto">
            <div className="bg-slate-800/80 backdrop-blur-md p-4 rounded-2xl border border-emerald-500/20 text-center space-y-1">
              <span className="text-2xl sm:text-3xl font-black text-emerald-400">26</span>
              <span className="block text-[11px] font-bold text-slate-300">سؤالاً رئيسياً وحالة عملية</span>
            </div>
            <div className="bg-slate-800/80 backdrop-blur-md p-4 rounded-2xl border border-teal-500/20 text-center space-y-1">
              <span className="text-2xl sm:text-3xl font-black text-teal-300">4</span>
              <span className="block text-[11px] font-bold text-slate-300">مستويات وظيفية معتمدة</span>
            </div>
            <div className="bg-slate-800/80 backdrop-blur-md p-4 rounded-2xl border border-amber-500/20 text-center space-y-1">
              <span className="text-2xl sm:text-3xl font-black text-amber-400">6</span>
              <span className="block text-[11px] font-bold text-slate-300">كفاءات مهنية بالنطاقات الـ 5</span>
            </div>
            <div className="bg-slate-800/80 backdrop-blur-md p-4 rounded-2xl border border-purple-500/20 text-center space-y-1">
              <span className="text-2xl sm:text-3xl font-black text-purple-300">100%</span>
              <span className="block text-[11px] font-bold text-slate-300">مطابقة لمعايير IIA 2024</span>
            </div>
          </div>
        </div>

        {/* TOP LEVEL NAVIGATION TABS */}
        <nav className="flex items-center gap-2 pt-6 overflow-x-auto custom-scrollbar border-t border-slate-800 mt-6">
          {[
            { id: 'questions', label: '🎯 بنك الأسئلة التفاعلي والتصحيح الفوري (26 سؤالاً)' },
            { id: 'quick_matrix', label: '🗺️ خريطة الاختيار السريع للأسئلة' },
            { id: 'methodology', label: '🏛️ الإطار المرجعي وإدارة المقابلة (الباب 1 و 2)' },
            { id: 'scoring_decision', label: '⚖️ حاسبة التقييم واتخاذ القرار (الملحق أ و ب)' },
            { id: 'written_case', label: '📝 المختبر الكتابي: صياغة الملاحظة (الملحق ج)' },
            { id: 'glossary_checklists', label: '📖 مسرد المصطلحات وقوائم التحقق (الملحق و & هـ)' }
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveGuideTab(tab.id as GuideActiveTab)}
              className={cn(
                "px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all whitespace-nowrap cursor-pointer flex items-center gap-2",
                activeGuideTab === tab.id
                  ? "bg-emerald-500 text-slate-950 font-black shadow-lg shadow-emerald-500/20 scale-102"
                  : "bg-slate-800/80 text-slate-300 hover:bg-slate-700 hover:text-white border border-slate-700/60"
              )}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: INTERACTIVE QUESTION BANK WITH INSTANT CORRECTION (طرح السؤال والإجابات والتصحيح) */}
      {/* ========================================================================= */}
      {activeGuideTab === 'questions' && (
        <div className="space-y-6">
          
          {/* Filter Bar & Controls */}
          <div className="bg-card rounded-2xl p-5 border border-border space-y-4 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              
              {/* Search Box */}
              <div className="relative flex-1">
                <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="ابحث في الأسئلة، المعايير المرجعية، الكفاءات، أو الحالات العملية..."
                  className="w-full pr-10 pl-4 py-2.5 rounded-xl text-xs sm:text-sm bg-muted/40 border border-border focus:border-emerald-500 focus:outline-hidden font-medium"
                />
                {searchQuery && (
                  <button 
                    onClick={() => setSearchQuery("")}
                    className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground text-xs font-bold"
                  >
                    مسح
                  </button>
                )}
              </div>

              {/* Level Filter Buttons */}
              <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar pb-1">
                {[
                  { id: 'all', label: 'الكل (26)' },
                  { id: 'junior', label: 'المبتدئ (1 - 4)' },
                  { id: 'senior', label: 'المشرف (5 - 8)' },
                  { id: 'manager', label: 'المدير (9 - 12)' },
                  { id: 'cae', label: 'رئيس المراجعة (13 - 15)' },
                  { id: 'specialized', label: 'تخصصي (16 - 20)' },
                  { id: 'behavioral', label: 'سلوكي وأخلاقي (21 - 26)' }
                ].map(lvl => (
                  <button
                    key={lvl.id}
                    onClick={() => setSelectedLevelFilter(lvl.id as AuditSeniority | "all")}
                    className={cn(
                      "px-3 py-1.5 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer",
                      selectedLevelFilter === lvl.id
                        ? "bg-emerald-500 text-slate-950 font-black shadow-xs"
                        : "bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border"
                    )}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Competency Filter Pills */}
            <div className="flex items-center gap-2 pt-2 border-t border-border/60 overflow-x-auto custom-scrollbar">
              <span className="text-xs font-bold text-muted-foreground shrink-0 flex items-center gap-1">
                <Filter className="w-3.5 h-3.5 text-emerald-600" /> تصفية بالكفاءة:
              </span>
              <button
                onClick={() => setSelectedCompetencyFilter("all")}
                className={cn(
                  "px-2.5 py-1 rounded-md text-[11px] font-bold transition-all cursor-pointer",
                  selectedCompetencyFilter === "all"
                    ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40"
                    : "bg-muted text-muted-foreground hover:text-foreground"
                )}
              >
                جميع الكفاءات
              </button>
              {COMPETENCIES_LIST.map(comp => (
                <button
                  key={comp.code}
                  onClick={() => setSelectedCompetencyFilter(comp.code)}
                  className={cn(
                    "px-2.5 py-1 rounded-md text-[11px] font-bold transition-all whitespace-nowrap cursor-pointer",
                    selectedCompetencyFilter === comp.code
                      ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40"
                      : "bg-muted text-muted-foreground hover:text-foreground"
                  )}
                >
                  <span className="font-mono ml-1 font-black">{comp.code}:</span> {comp.nameAr}
                </button>
              ))}
            </div>
          </div>

          {/* Results Counter & Actions */}
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-muted-foreground">
              عرض <strong className="text-emerald-600 dark:text-emerald-400">{filteredQuestions.length}</strong> من أصل 26 سؤالاً رئيسياً
            </span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setExpandedQuestionId(expandedQuestionId ? null : (filteredQuestions[0]?.id || 1))}
                className="text-xs font-bold text-emerald-600 hover:text-emerald-700 dark:text-emerald-400 flex items-center gap-1 cursor-pointer"
              >
                {expandedQuestionId ? "طي الكل" : "توسيع الكل"}
              </button>
            </div>
          </div>

          {/* QUESTIONS LIST ACCORDION & INTERACTIVE OPTIONS */}
          <div className="space-y-5">
            {filteredQuestions.map((q) => {
              const isExpanded = expandedQuestionId === q.id;
              const selectedOptId = selectedAnswers[q.id];
              const selectedOpt = q.options.find(o => o.id === selectedOptId);
              const isBookmarked = bookmarkedQuestions.includes(q.id);

              return (
                <div 
                  key={q.id}
                  className={cn(
                    "bg-card rounded-3xl border transition-all duration-200 overflow-hidden shadow-xs",
                    isExpanded ? "border-emerald-500/40 shadow-md ring-1 ring-emerald-500/20" : "border-border hover:border-border/80"
                  )}
                >
                  {/* Card Header Top Bar */}
                  <div 
                    onClick={() => setExpandedQuestionId(isExpanded ? null : q.id)}
                    className="p-5 sm:p-6 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 select-none hover:bg-muted/30 transition-colors"
                  >
                    <div className="space-y-2 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 rounded-lg text-xs font-black font-mono">
                          السؤال #{q.number}
                        </span>
                        <span className="px-2.5 py-1 bg-muted text-muted-foreground rounded-lg text-xs font-bold">
                          {q.levelLabel}
                        </span>
                        <span className="px-2.5 py-1 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-lg text-xs font-bold">
                          {q.standardsRef}
                        </span>
                        <div className="flex items-center gap-1">
                          {q.competencies.map(c => (
                            <span key={c} className="px-2 py-0.5 bg-amber-500/10 text-amber-700 dark:text-amber-300 rounded text-[11px] font-bold">
                              {c}
                            </span>
                          ))}
                        </div>
                      </div>

                      <h3 className="text-base sm:text-lg font-black text-foreground leading-snug">
                        {q.mainQuestion}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3 shrink-0 self-end md:self-center">
                      <span className="text-xs font-bold text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-emerald-600" /> {q.timeEstimate}
                      </span>
                      <span className="px-2.5 py-1 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 text-xs font-black rounded-lg border border-emerald-500/20">
                        مستهدف: {q.targetScore}/5
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleBookmark(q.id);
                        }}
                        className={cn(
                          "p-2 rounded-xl border transition-all cursor-pointer",
                          isBookmarked 
                            ? "bg-amber-500/20 text-amber-600 border-amber-500/40" 
                            : "bg-muted/60 text-muted-foreground border-border hover:text-foreground"
                        )}
                        title="حفظ السؤال في المفضلة"
                      >
                        <Bookmark className="w-4 h-4" />
                      </button>
                      <div className="p-2 rounded-xl bg-muted text-muted-foreground">
                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </div>
                    </div>
                  </div>

                  {/* Expanded Content: Practical Case & Interactive Options & Correction */}
                  {isExpanded && (
                    <div className="p-5 sm:p-8 pt-0 space-y-6 border-t border-border/60 bg-card">
                      
                      {/* Practical Case Scenario Box */}
                      <div className="bg-gradient-to-br from-amber-500/5 via-amber-500/10 to-transparent p-5 sm:p-6 rounded-2xl border border-amber-500/30 space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-black text-amber-700 dark:text-amber-400 flex items-center gap-1.5 uppercase tracking-wide">
                            <Layers className="w-4 h-4" /> الحالة العملية التطبيقية: {q.caseStudy.title}
                          </span>
                          <span className="text-[11px] font-bold text-muted-foreground">
                            سيناريو المقابلة الواقعي 🎯
                          </span>
                        </div>
                        <p className="text-sm sm:text-base font-bold text-foreground leading-relaxed">
                          "{q.caseStudy.scenario}"
                        </p>
                        <div className="text-xs text-muted-foreground pt-1 border-t border-amber-500/20 flex items-center gap-1 font-medium">
                          <Target className="w-3.5 h-3.5 text-amber-600" /> <strong>السياق التقييمي:</strong> {q.caseStudy.context}
                        </div>
                      </div>

                      {/* ========================================================================= */}
                      {/* INTERACTIVE MULTIPLE CHOICE OPTIONS (طرح الخيارات وظهور التصحيح الفوري) */}
                      {/* ========================================================================= */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <h4 className="text-xs sm:text-sm font-black text-foreground flex items-center gap-2">
                            <Zap className="w-4 h-4 text-emerald-600" />
                            اختر إجابة المرشح / القرار المهني لتحليل ومطابقة النتيجة:
                          </h4>
                          <span className="text-xs text-muted-foreground font-medium">
                            (انقر على أي خيار لعرض التصحيح الفوري والتحليل المعياري)
                          </span>
                        </div>

                        <div className="grid grid-cols-1 gap-3">
                          {q.options.map((opt, idx) => {
                            const isSelected = selectedOptId === opt.id;
                            return (
                              <button
                                key={opt.id}
                                onClick={() => setSelectedAnswers(prev => ({ ...prev, [q.id]: opt.id }))}
                                className={cn(
                                  "w-full text-right p-4 sm:p-5 rounded-2xl border transition-all duration-200 cursor-pointer flex items-start gap-3.5",
                                  isSelected
                                    ? opt.isCorrect
                                      ? "bg-emerald-500/10 border-emerald-500 text-emerald-950 dark:text-emerald-100 ring-2 ring-emerald-500/30"
                                      : opt.isRedFlag
                                        ? "bg-red-500/10 border-red-500 text-red-950 dark:text-red-100 ring-2 ring-red-500/30"
                                        : "bg-amber-500/10 border-amber-500 text-amber-950 dark:text-amber-100 ring-2 ring-amber-500/30"
                                    : "bg-muted/30 hover:bg-muted/60 border-border text-foreground"
                                )}
                              >
                                <span className={cn(
                                  "w-7 h-7 rounded-xl font-black font-mono text-xs flex items-center justify-center shrink-0 border transition-all",
                                  isSelected
                                    ? opt.isCorrect
                                      ? "bg-emerald-500 text-white border-emerald-600"
                                      : opt.isRedFlag
                                        ? "bg-red-500 text-white border-red-600"
                                        : "bg-amber-500 text-white border-amber-600"
                                    : "bg-card border-border text-muted-foreground"
                                )}>
                                  {String.fromCharCode(65 + idx)}
                                </span>

                                <div className="space-y-1 flex-1">
                                  <p className="text-xs sm:text-sm font-bold leading-relaxed">
                                    {opt.text}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {/* INSTANT CORRECTION & DETAILED ANALYSIS BOX */}
                      {selectedOpt && (
                        <div className={cn(
                          "p-5 sm:p-6 rounded-2xl border space-y-4 animate-in fade-in duration-300",
                          selectedOpt.isCorrect
                            ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-950 dark:text-emerald-100"
                            : selectedOpt.isRedFlag
                              ? "bg-red-500/10 border-red-500/40 text-red-950 dark:text-red-100"
                              : "bg-amber-500/10 border-amber-500/40 text-amber-950 dark:text-amber-100"
                        )}>
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-current/20">
                            <div className="flex items-center gap-2 font-black text-sm sm:text-base">
                              {selectedOpt.isCorrect ? (
                                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                              ) : selectedOpt.isRedFlag ? (
                                <ShieldAlert className="w-5 h-5 text-red-600 shrink-0" />
                              ) : (
                                <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0" />
                              )}
                              <span>{selectedOpt.feedback}</span>
                            </div>
                            <span className="px-3 py-1 bg-card rounded-full text-xs font-black font-mono border border-current/20 text-foreground">
                              الدرجة المستحقة: {selectedOpt.score} من 5.0
                            </span>
                          </div>

                          <div className="space-y-2">
                            <h5 className="text-xs font-black uppercase tracking-wide text-foreground">
                              💡 التحليل المعياري للقرار المهني:
                            </h5>
                            <p className="text-xs sm:text-sm font-medium leading-relaxed">
                              {selectedOpt.analysis}
                            </p>
                          </div>
                        </div>
                      )}

                      {/* ========================================================================= */}
                      {/* MODEL ANSWER & EVALUATION CRITERIA (الإجابة النموذجية ومؤشرات التقييم) */}
                      {/* ========================================================================= */}
                      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 pt-4 border-t border-border">
                        
                        {/* Model Answer Breakdown */}
                        <div className="bg-muted/20 p-5 rounded-2xl border border-border space-y-3">
                          <div className="flex items-center justify-between">
                            <h5 className="text-xs sm:text-sm font-black text-foreground flex items-center gap-1.5">
                              <BookOpen className="w-4 h-4 text-emerald-600" />
                              الإجابة النموذجية المتوقعة من المرشح:
                            </h5>
                            <button
                              onClick={() => handleCopyText(`model-${q.id}`, q.modelAnswer.join("\n"))}
                              className="text-[11px] font-bold text-muted-foreground hover:text-foreground flex items-center gap-1 cursor-pointer"
                            >
                              {copiedId === `model-${q.id}` ? <Check className="w-3 h-3 text-emerald-600" /> : <Copy className="w-3 h-3" />}
                              {copiedId === `model-${q.id}` ? "تم النسخ" : "نسخ النموذج"}
                            </button>
                          </div>
                          <ul className="space-y-2 text-xs sm:text-sm text-foreground/90 font-medium leading-relaxed">
                            {q.modelAnswer.map((item, mIdx) => (
                              <li key={mIdx} className="flex items-start gap-2 bg-card p-2.5 rounded-xl border border-border/60">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mt-2 shrink-0" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Positive Indicators & Red Flags */}
                        <div className="space-y-4">
                          
                          {/* Positive Indicators */}
                          <div className="bg-emerald-500/5 p-4 rounded-2xl border border-emerald-500/20 space-y-2">
                            <h5 className="text-xs font-black text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5" /> مؤشرات التقييم الإيجابية (ما تبحث عنه):
                            </h5>
                            <ul className="space-y-1.5 text-xs text-foreground/80 font-medium">
                              {q.positiveIndicators.map((ind, iIdx) => (
                                <li key={iIdx} className="flex items-start gap-2">
                                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                                  <span>{ind}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          {/* Red Flags */}
                          <div className="bg-red-500/5 p-4 rounded-2xl border border-red-500/20 space-y-2">
                            <h5 className="text-xs font-black text-red-700 dark:text-red-300 flex items-center gap-1.5">
                              <ShieldAlert className="w-3.5 h-3.5" /> العلامات التحذيرية وحالات الرفض (Red Flags):
                            </h5>
                            <ul className="space-y-1.5 text-xs text-foreground/80 font-medium">
                              {q.redFlags.map((rf, rIdx) => (
                                <li key={rIdx} className="flex items-start gap-2">
                                  <XCircle className="w-3.5 h-3.5 text-red-600 shrink-0 mt-0.5" />
                                  <span>{rf}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* Follow-up Probing Questions */}
                      <div className="bg-card p-4 sm:p-5 rounded-2xl border border-border space-y-2.5">
                        <h5 className="text-xs font-black text-foreground flex items-center gap-1.5">
                          <HelpCircle className="w-4 h-4 text-blue-600" /> أسئلة المتابعة المقترحة لسبر العمق (Follow-up Probing):
                        </h5>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                          {q.followUpQuestions.map((fq, fIdx) => (
                            <div key={fIdx} className="bg-muted/40 p-3 rounded-xl border border-border/70 text-xs font-bold text-foreground/90 flex items-start gap-2">
                              <span className="font-mono text-blue-600 shrink-0">#{fIdx + 1}</span>
                              <span>{fq}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Evaluator Notes & Action Strip */}
                      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-border">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-muted-foreground">تقييمك للمرشح في هذا السؤال:</span>
                          {[1, 2, 3, 4, 5].map(score => (
                            <button
                              key={score}
                              onClick={() => setAssignedScores(prev => ({ ...prev, [q.id]: score }))}
                              className={cn(
                                "w-7 h-7 rounded-lg text-xs font-black font-mono transition-all cursor-pointer",
                                assignedScores[q.id] === score
                                  ? "bg-emerald-600 text-white shadow-xs scale-110"
                                  : "bg-muted hover:bg-muted/80 text-muted-foreground"
                              )}
                            >
                              {score}
                            </button>
                          ))}
                        </div>

                        {onStartAiSimulation && (
                          <button
                            onClick={() => onStartAiSimulation(q.title, q.mainQuestion + "\n\n" + q.caseStudy.scenario)}
                            className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white text-xs font-black rounded-xl transition-all shadow-md shadow-emerald-600/20 flex items-center justify-center gap-2 cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5" /> إطلاق في المحاكي الذكي (AI Roleplay)
                          </button>
                        )}
                      </div>

                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: QUICK SELECTION MATRIX (خريطة الاختيار السريع للأسئلة) */}
      {/* ========================================================================= */}
      {activeGuideTab === 'quick_matrix' && (
        <div className="space-y-6">
          <div className="bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-xs space-y-3">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-emerald-500/15 text-emerald-600 rounded-xl">
                <Compass className="w-5 h-5" />
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-foreground">
                خريطة الاختيار السريع للأسئلة حسب المستوى الوظيفي
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-muted-foreground font-medium leading-relaxed">
              دليل اللجنة لاختيار وتثبيت حزمة الأسئلة القياسية لكل مرشح لضمان عدالة المقابلة المهيكلة وتغطية الكفاءات الحرجة وفق زمن الجلسة المحدد.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {QUICK_SELECTION_MATRIX.map((mat) => (
              <div 
                key={mat.levelId}
                className="bg-card rounded-3xl border border-border p-6 space-y-5 shadow-xs hover:border-emerald-500/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
                    <div>
                      <span className="px-3 py-1 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 rounded-lg text-xs font-black">
                        الخبرة: {mat.experienceYears}
                      </span>
                      <h3 className="text-base sm:text-lg font-black text-foreground mt-2">
                        {mat.levelTitle}
                      </h3>
                    </div>
                    <span className="px-3 py-1 bg-muted text-muted-foreground text-xs font-bold rounded-lg shrink-0">
                      ⏱️ {mat.interviewDuration}
                    </span>
                  </div>

                  {/* Core Questions Recommendation */}
                  <div className="space-y-2">
                    <span className="text-xs font-black text-emerald-600 uppercase tracking-wide flex items-center gap-1">
                      <Target className="w-3.5 h-3.5" /> الأسئلة الأساسية ({mat.recommendedSelection}):
                    </span>
                    <div className="grid grid-cols-1 gap-1.5">
                      {mat.coreQuestions.map(q => (
                        <div key={q.id} className="p-2.5 bg-muted/40 rounded-xl text-xs font-bold text-foreground flex items-center justify-between">
                          <span className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-md bg-emerald-500/20 text-emerald-700 font-mono text-[11px] font-black flex items-center justify-center">
                              #{q.id}
                            </span>
                            <span>{q.title}</span>
                          </span>
                          <button
                            onClick={() => {
                              setSelectedLevelFilter("all");
                              setExpandedQuestionId(q.id);
                              setActiveGuideTab("questions");
                            }}
                            className="text-[11px] font-bold text-emerald-600 hover:underline"
                          >
                            عرض السؤال ←
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Specialized Questions */}
                  <div className="space-y-2">
                    <span className="text-xs font-black text-blue-600 uppercase tracking-wide flex items-center gap-1">
                      <Zap className="w-3.5 h-3.5" /> المحاور التخصصية:
                    </span>
                    <div className="grid grid-cols-1 gap-1.5">
                      {mat.specializedQuestions.map(sq => (
                        <div key={sq.id} className="p-2.5 bg-blue-500/5 rounded-xl text-xs font-bold text-foreground flex items-center justify-between border border-blue-500/15">
                          <span className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-md bg-blue-500/20 text-blue-700 font-mono text-[11px] font-black flex items-center justify-center">
                              #{sq.id}
                            </span>
                            <span>{sq.title}</span>
                          </span>
                          <button
                            onClick={() => {
                              setSelectedLevelFilter("all");
                              setExpandedQuestionId(sq.id);
                              setActiveGuideTab("questions");
                            }}
                            className="text-[11px] font-bold text-blue-600 hover:underline"
                          >
                            عرض السؤال ←
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Behavioral Questions */}
                  <div className="space-y-2">
                    <span className="text-xs font-black text-purple-600 uppercase tracking-wide flex items-center gap-1">
                      <Award className="w-3.5 h-3.5" /> الأسئلة السلوكية والأخلاقية ({mat.recommendedBehavioral}):
                    </span>
                    <div className="grid grid-cols-1 gap-1.5">
                      {mat.behavioralQuestions.map(bq => (
                        <div key={bq.id} className="p-2.5 bg-purple-500/5 rounded-xl text-xs font-bold text-foreground flex items-center justify-between border border-purple-500/15">
                          <span className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-md bg-purple-500/20 text-purple-700 font-mono text-[11px] font-black flex items-center justify-center">
                              #{bq.id}
                            </span>
                            <span>{bq.title}</span>
                          </span>
                          <button
                            onClick={() => {
                              setSelectedLevelFilter("all");
                              setExpandedQuestionId(bq.id);
                              setActiveGuideTab("questions");
                            }}
                            className="text-[11px] font-bold text-purple-600 hover:underline"
                          >
                            عرض السؤال ←
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer Score Requirements */}
                <div className="pt-4 border-t border-border flex items-center justify-between text-xs">
                  <div>
                    <span className="text-muted-foreground block text-[11px]">الحد الأدنى للدرجة:</span>
                    <span className="font-black text-emerald-600 text-sm">{mat.minWeightedScore} من 5.0</span>
                  </div>
                  <div className="text-left">
                    <span className="text-muted-foreground block text-[11px]">الشرط الحرج:</span>
                    <span className="font-bold text-foreground">{mat.criticalConditions}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: METHODOLOGY & STANDARDS (الباب 1 و 2) */}
      {/* ========================================================================= */}
      {activeGuideTab === 'methodology' && (
        <div className="space-y-6">
          
          {/* 5 Domains & 15 Principles Overview */}
          <div className="bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-xs space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                <BookOpen className="w-3.5 h-3.5" /> الباب الأول: الإطار المرجعي ومنهجية الدليل
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-foreground">
                المعايير العالمية للمراجعة الداخلية 2024 (النطاقات الخمسة)
              </h2>
              <p className="text-xs sm:text-sm text-muted-foreground font-medium">
                تقوم المعايير العالمية على 5 نطاقات و 15 مبدأً و 52 معياراً، رُبطت بها أسئلة الدليل وكفاءات التقييم الست:
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
              {[
                { domain: "النطاق الأول", title: "غرض المراجعة الداخلية", desc: "بيان الغرض: خلق القيمة وحمايتها واستدامتها." },
                { domain: "النطاق الثاني", title: "الأخلاقيات والمهنية", desc: "المبادئ 1 إلى 5: النزاهة، الموضوعية، الكفاءة، العناية، السرية." },
                { domain: "النطاق الثالث", title: "حوكمة الوظيفة", desc: "المبادئ 6 إلى 8: التفويض من المجلس، الاستقلال، إشراف المجلس." },
                { domain: "النطاق الرابع", title: "إدارة وظيفة المراجعة", desc: "المبادئ 9 إلى 12: التخطيط الاستراتيجي، الموارد، التواصل، الجودة." },
                { domain: "النطاق الخامس", title: "تنفيذ الخدمات", desc: "المبادئ 13 إلى 15: تخطيط المهام، تنفيذ العمل، إبلاغ النتائج والمتابعة." }
              ].map((d, i) => (
                <div key={i} className="bg-muted/30 p-4 rounded-2xl border border-border space-y-1.5">
                  <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 rounded text-[10px] font-black">
                    {d.domain}
                  </span>
                  <h4 className="text-xs font-black text-foreground">{d.title}</h4>
                  <p className="text-[11px] text-muted-foreground leading-relaxed">{d.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 6 Core Competencies Rubric */}
          <div className="bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-xs space-y-5">
            <h3 className="text-lg sm:text-xl font-black text-foreground flex items-center gap-2">
              <Scale className="w-5 h-5 text-emerald-600" /> الكفاءات الست المُقيَّمة وسلم الدرجات
            </h3>

            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="bg-muted/60 text-muted-foreground border-b border-border">
                    <th className="p-3 font-black">الرمز</th>
                    <th className="p-3 font-black">الكفاءة</th>
                    <th className="p-3 font-black">المضمون المعياري</th>
                    <th className="p-3 font-black">الدرجة 1 (غير مقبول)</th>
                    <th className="p-3 font-black">الدرجة 3 (يستوفي التوقع)</th>
                    <th className="p-3 font-black">الدرجة 5 (استثنائي)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {COMPETENCIES_LIST.map((comp) => (
                    <tr key={comp.code} className="hover:bg-muted/30">
                      <td className="p-3 font-mono font-black text-emerald-600">{comp.code}</td>
                      <td className="p-3 font-bold text-foreground whitespace-nowrap">{comp.nameAr}</td>
                      <td className="p-3 text-muted-foreground">{comp.description}</td>
                      <td className="p-3 text-red-600 dark:text-red-400">{comp.level1Anchor}</td>
                      <td className="p-3 text-foreground">{comp.level3Anchor}</td>
                      <td className="p-3 text-emerald-600 dark:text-emerald-400 font-bold">{comp.level5Anchor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Interview Stages & Managing Biases (الباب الثاني) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            
            {/* 90-min standard agenda */}
            <div className="bg-card rounded-3xl p-6 border border-border space-y-4 shadow-xs">
              <h3 className="text-base font-black text-foreground flex items-center gap-2">
                <Clock className="w-4 h-4 text-emerald-600" /> مراحل المقابلة وتوزيع الوقت (90 دقيقة)
              </h3>
              <div className="space-y-2 text-xs">
                {[
                  { phase: "الافتتاح والترحيب", time: "5 دقائق", desc: "تعريف اللجنة، شرح الهيكل، وتأكيد السرية." },
                  { phase: "الخلفية والدافعية", time: "10 دقائق", desc: "أسئلة الافتتاح والتحقق من السيرة والإنجازات." },
                  { phase: "الأسئلة الفنية المباشرة", time: "25 دقيقة", desc: "سؤالان أو 3 من بنك المستوى مع أسئلة المتابعة." },
                  { phase: "الحالة العملية المعمقة", time: "20 دقيقة", desc: "حالة معقدة لاختبار التفكير والتحليل الواقعي." },
                  { phase: "الأسئلة السلوكية والأخلاقية", time: "15 دقيقة", desc: "سؤالان من الباب الخامس (النزاهة والموضوعية)." },
                  { phase: "أسئلة المرشح", time: "8 دقائق", desc: "إتاحة الفرصة للمرشح لقياس اهتماماته المهنية." },
                  { phase: "الختام والخطوات التالية", time: "7 دقائق", desc: "شكر المرشح دون إشارة إلى النتيجة." }
                ].map((item, i) => (
                  <div key={i} className="p-2.5 bg-muted/30 rounded-xl flex items-center justify-between">
                    <div>
                      <strong className="text-foreground block">{item.phase}</strong>
                      <span className="text-[11px] text-muted-foreground">{item.desc}</span>
                    </div>
                    <span className="px-2.5 py-1 bg-card rounded-lg font-mono font-bold text-emerald-600 border border-border text-[11px]">
                      {item.time}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cognitive Biases Control */}
            <div className="bg-card rounded-3xl p-6 border border-border space-y-4 shadow-xs">
              <h3 className="text-base font-black text-foreground flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" /> العدالة والسيطرة على التحيزات الإدراكية
              </h3>
              <div className="space-y-2 text-xs">
                {[
                  { bias: "تأثير الهالة (Halo Effect)", fix: "قيّم كل كفاءة على حدة وسجل الدليل قبل الانتقال للتالي." },
                  { bias: "تحيز التشابه (Similarity)", fix: "التزم بالمعايير المكتوبة ولا تمنح نقاطاً للألفة الشخصية." },
                  { bias: "الانطباع الأول (First Impression)", fix: "أجّل الحكم حتى نهاية المقابلة وراجع ملاحظاتك المكتوبة." },
                  { bias: "الحداثة والتباين (Recency/Contrast)", fix: "قيّم المرشح بمعياره المستقل وليس بمقارنته بمن سبقه." },
                  { bias: "تحيز التأكيد (Confirmation Bias)", fix: "اطرح أسئلة المتابعة نفسها لجميع المرشحين بنفس الصيغة." },
                  { bias: "الإجابات البلاغية (Rhetoric)", fix: "اطلب دائماً مثالاً محدداً أو رقماً أو دليلاً قابلاً للتحقق." }
                ].map((b, i) => (
                  <div key={i} className="p-2.5 bg-muted/30 rounded-xl space-y-0.5">
                    <strong className="text-emerald-700 dark:text-emerald-400 font-bold block">{b.bias}</strong>
                    <p className="text-[11px] text-muted-foreground">{b.fix}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: SCORING & DECISION CALCULATOR (الملحق أ و ب) */}
      {/* ========================================================================= */}
      {activeGuideTab === 'scoring_decision' && (
        <div className="space-y-6">
          <div className="bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-border pb-5">
              <div>
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <Scale className="w-3.5 h-3.5" /> الباب السادس والملاحق أ & ب
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-foreground mt-1">
                  نموذج تقييم المرشح وحاسبة القرار النهائي
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="px-4 py-2 bg-muted hover:bg-muted/80 text-foreground rounded-xl text-xs font-bold border border-border flex items-center gap-1.5 cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" /> طباعة النموذج
                </button>
              </div>
            </div>

            {/* Candidate & Job Profile Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-muted-foreground">اسم المرشح:</label>
                <input
                  type="text"
                  value={candidateName}
                  onChange={(e) => setCandidateName(e.target.value)}
                  placeholder="أدخل اسمك أو اسم المرشح"
                  className="w-full px-3.5 py-2 rounded-xl text-xs font-bold bg-muted/40 border border-border focus:border-emerald-500 focus:outline-hidden"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-muted-foreground">الوظيفة المستهدفة:</label>
                <input
                  type="text"
                  value={targetPosition}
                  onChange={(e) => setTargetPosition(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl text-xs font-bold bg-muted/40 border border-border focus:border-emerald-500 focus:outline-hidden"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-muted-foreground">المستوى الوظيفي:</label>
                <select
                  value={targetLevel}
                  onChange={(e) => setTargetLevel(e.target.value as any)}
                  className="w-full px-3.5 py-2 rounded-xl text-xs font-bold bg-muted/40 border border-border focus:border-emerald-500 focus:outline-hidden"
                >
                  <option value="junior">المراجع المبتدئ (Junior - حد أدنى 3.0)</option>
                  <option value="senior">المراجع الأول / المشرف (Senior - حد أدنى 3.5)</option>
                  <option value="manager">مدير المراجعة (Manager - حد أدنى 4.0)</option>
                  <option value="cae">رئيس المراجعة الداخلية (CAE - حد أدنى 4.25)</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-muted-foreground">اسم المقيّم / اللجنة:</label>
                <input
                  type="text"
                  value={evaluatorName}
                  onChange={(e) => setEvaluatorName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl text-xs font-bold bg-muted/40 border border-border focus:border-emerald-500 focus:outline-hidden"
                />
              </div>
            </div>

            {/* 6 Competencies Live Scoring Sliders */}
            <div className="space-y-4 pt-4 border-t border-border">
              <h3 className="text-base font-black text-foreground flex items-center justify-between">
                <span>أولاً: تقييم الكفاءات الست والأوزان النسبية</span>
                <span className="text-xs font-normal text-muted-foreground">(الدرجات من 1.0 إلى 5.0)</span>
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {COMPETENCIES_LIST.map((comp) => {
                  const weight = comp.weights[targetLevel];
                  const currentScore = competencyScores[comp.code] || 3.0;
                  return (
                    <div key={comp.code} className="bg-muted/30 p-4 rounded-2xl border border-border space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-xs text-foreground flex items-center gap-1.5">
                          <span className="font-mono font-black text-emerald-600">{comp.code}:</span>
                          {comp.nameAr}
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-[11px] font-bold text-muted-foreground font-mono">
                            الوزن: {weight}%
                          </span>
                          <span className="px-2.5 py-0.5 bg-emerald-500/20 text-emerald-800 dark:text-emerald-200 rounded-lg text-xs font-black font-mono">
                            {currentScore.toFixed(1)} / 5
                          </span>
                        </div>
                      </div>

                      <input
                        type="range"
                        min="1"
                        max="5"
                        step="0.5"
                        value={currentScore}
                        onChange={(e) => setCompetencyScores(prev => ({ ...prev, [comp.code]: parseFloat(e.target.value) }))}
                        className="w-full accent-emerald-600 cursor-pointer"
                      />

                      <div className="flex items-center justify-between text-[10px] text-muted-foreground font-medium">
                        <span>1. غير مقبول</span>
                        <span>3. يستوفي التوقع</span>
                        <span>5. استثنائي</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Automatic Disqualification Checks (حالات الرفض التلقائي) */}
            <div className="space-y-3 pt-4 border-t border-border">
              <h3 className="text-base font-black text-red-600 dark:text-red-400 flex items-center gap-2">
                <ShieldAlert className="w-4 h-4" /> ثانياً: فحص حالات الرفض التلقائي (6 حالات حرجة)
              </h3>
              <p className="text-xs text-muted-foreground font-medium">
                تستوجب أي من الحالات الآتية استبعاد المرشح فوراً بغض النظر عن درجته الموزونة:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {DISQUALIFICATION_CONDITIONS.map((cond) => {
                  const isFlagged = disqualificationFlags.includes(cond.id);
                  return (
                    <div 
                      key={cond.id}
                      onClick={() => setDisqualificationFlags(prev => 
                        isFlagged ? prev.filter(id => id !== cond.id) : [...prev, cond.id]
                      )}
                      className={cn(
                        "p-3.5 rounded-xl border transition-all cursor-pointer flex items-start gap-3 select-none",
                        isFlagged 
                          ? "bg-red-500/15 border-red-500 text-red-950 dark:text-red-100 ring-1 ring-red-500/30" 
                          : "bg-muted/20 hover:bg-muted/40 border-border text-foreground"
                      )}
                    >
                      <input
                        type="checkbox"
                        checked={isFlagged}
                        onChange={() => {}}
                        className="mt-1 accent-red-600 cursor-pointer"
                      />
                      <div className="space-y-0.5">
                        <strong className="text-xs font-bold block">{cond.title}</strong>
                        <span className="text-[11px] text-muted-foreground block">{cond.description}</span>
                        <span className="text-[10px] font-mono text-emerald-600">{cond.standardsRef}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Summary & Decision Box (الملحق ب) */}
            <div className={cn(
              "p-6 rounded-3xl border space-y-4",
              isDisqualified
                ? "bg-red-500/10 border-red-500/40 text-red-950 dark:text-red-100"
                : isPassedScore
                  ? "bg-emerald-500/10 border-emerald-500/40 text-emerald-950 dark:text-emerald-100"
                  : "bg-amber-500/10 border-amber-500/40 text-amber-950 dark:text-amber-100"
            )}>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-current/20">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider block">نتيجة التقييم الموزون:</span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl sm:text-4xl font-black font-mono">{currentWeightedScore}</span>
                    <span className="text-xs font-bold">/ 5.0 (الحد الأدنى للمستوى: {minRequiredScore})</span>
                  </div>
                </div>

                <div className="space-y-1 sm:text-left">
                  <span className="text-xs font-bold block">حالة الشروط الحرجة:</span>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-black inline-block",
                    isDisqualified
                      ? "bg-red-500 text-white"
                      : isPassedScore
                        ? "bg-emerald-500 text-slate-950"
                        : "bg-amber-500 text-slate-950"
                  )}>
                    {isDisqualified ? "🚫 مرفوض تلقائياً لوجود مخالفة جسيمة" : checkCriticalConditions()}
                  </span>
                </div>
              </div>

              {/* Committee Final Decision Selector */}
              <div className="space-y-3">
                <label className="text-xs font-bold block text-foreground">القرار النهائي للجنة المقابلة:</label>
                <div className="flex flex-wrap items-center gap-3">
                  {[
                    { id: 'hire', label: '✅ التعيين المباشر', disabled: isDisqualified || !isPassedScore },
                    { id: 'conditional', label: '⚠️ التعيين المشروط (مع خطة تطوير)', disabled: isDisqualified },
                    { id: 'reject', label: '❌ عدم التعيين' }
                  ].map(dec => (
                    <button
                      key={dec.id}
                      disabled={dec.disabled}
                      onClick={() => setCommitteeDecision(dec.id as any)}
                      className={cn(
                        "px-4 py-2 rounded-xl text-xs font-black transition-all cursor-pointer",
                        committeeDecision === dec.id
                          ? "bg-foreground text-background shadow-md"
                          : "bg-card hover:bg-muted text-foreground border border-border disabled:opacity-40 disabled:cursor-not-allowed"
                      )}
                    >
                      {dec.label}
                    </button>
                  ))}
                </div>

                <div className="space-y-1.5 pt-2">
                  <label className="text-xs font-bold text-foreground">سبب القرار في جملة واحدة واضحة ومحددة (الملحق ب):</label>
                  <textarea
                    rows={2}
                    value={decisionReason}
                    onChange={(e) => setDecisionReason(e.target.value)}
                    className="w-full p-3 rounded-xl text-xs bg-card border border-border focus:border-emerald-500 focus:outline-hidden font-medium text-foreground"
                    placeholder="اكتب مبررات التعيين أو الرفض استناداً للأدلة التي ظهرت في المقابلة..."
                  />
                </div>
              </div>

            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: WRITTEN CASE STUDY EXERCISE (الملحق ج: صياغة ملاحظة مراجعة) */}
      {/* ========================================================================= */}
      {activeGuideTab === 'written_case' && (
        <div className="space-y-6">
          <div className="bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-xs space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-5">
              <div className="space-y-1">
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" /> الملحق ج: تمرين كتابي مهني (40 دقيقة)
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-foreground">
                  تمرين عملي: صياغة ملاحظة مراجعة احترافية (السلف النقدية)
                </h2>
                <p className="text-xs text-muted-foreground font-medium">
                  المستوى المستهدف: المراجع المبتدئ المتقدم والمراجع الأول • مقياس التصحيح: 100 درجة
                </p>
              </div>

              <button
                onClick={() => setShowWrittenModelAnswer(!showWrittenModelAnswer)}
                className="px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-black shadow-md transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5" />
                {showWrittenModelAnswer ? "إخفاء مفتاح التصحيح" : "عرض مفتاح التصحيح النموذجي"}
              </button>
            </div>

            {/* Scenario & Sample Findings */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              <div className="bg-muted/30 p-5 rounded-2xl border border-border space-y-3">
                <h3 className="text-xs font-black text-foreground uppercase tracking-wide flex items-center gap-1.5">
                  <Building className="w-4 h-4 text-emerald-600" /> سيناريو الحالة والسياسة المعتمدة:
                </h3>
                <p className="text-xs sm:text-sm text-foreground/90 font-medium leading-relaxed whitespace-pre-line">
                  {WRITTEN_CASE_SCENARIO.scenarioDescription}
                </p>
              </div>

              <div className="bg-amber-500/5 p-5 rounded-2xl border border-amber-500/20 space-y-3">
                <h3 className="text-xs font-black text-amber-700 dark:text-amber-400 uppercase tracking-wide flex items-center gap-1.5">
                  <Layers className="w-4 h-4" /> نتائج الفحص الميداني (العينة: 60 سلفة):
                </h3>
                <ul className="space-y-1.5 text-xs text-foreground/90 font-medium">
                  {WRITTEN_CASE_SCENARIO.sampleResults.map((res, rIdx) => (
                    <li key={rIdx} className="flex items-start gap-2">
                      <span className="font-mono text-amber-600 font-bold shrink-0">#{rIdx + 1}</span>
                      <span>{res}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Interactive Drafting Fields (عناصر الملاحظة الخمسة) */}
            <div className="space-y-4 pt-4 border-t border-border">
              <h3 className="text-base font-black text-foreground">
                المطلوب: قم بصياغة عناصر الملاحظة الخمسة في الحقول التالية:
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground flex items-center justify-between">
                    <span>1. المعيار المرجعي (Criteria - 10 درجات):</span>
                    <span className="text-[10px] text-muted-foreground">بنود السياسة الثلاثة</span>
                  </label>
                  <textarea
                    rows={3}
                    value={writtenAnswers.criteria}
                    onChange={(e) => setWrittenAnswers(prev => ({ ...prev, criteria: e.target.value }))}
                    placeholder="اكتب المعيار المرجعي المعتمد في سياسة الشركة بدقة..."
                    className="w-full p-3 rounded-xl text-xs bg-muted/30 border border-border focus:border-emerald-500 focus:outline-hidden font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground flex items-center justify-between">
                    <span>2. الحالة الفعلية (Condition - 20 درجة):</span>
                    <span className="text-[10px] text-muted-foreground">أرقام الفحص الواقعية بدقة</span>
                  </label>
                  <textarea
                    rows={3}
                    value={writtenAnswers.condition}
                    onChange={(e) => setWrittenAnswers(prev => ({ ...prev, condition: e.target.value }))}
                    placeholder="اكتب ما تم اكتشافه فعلياً بالأرقام والنسب الحقيقية..."
                    className="w-full p-3 rounded-xl text-xs bg-muted/30 border border-border focus:border-emerald-500 focus:outline-hidden font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground flex items-center justify-between">
                    <span>3. السبب الجذري (Cause - 20 درجة):</span>
                    <span className="text-[10px] text-muted-foreground">التمييز بين السبب والعرض</span>
                  </label>
                  <textarea
                    rows={3}
                    value={writtenAnswers.cause}
                    onChange={(e) => setWrittenAnswers(prev => ({ ...prev, cause: e.target.value }))}
                    placeholder="حلل السبب الأساسي (غياب الضابط الآلي المانع، الاعتماد على فحص يدوي)..."
                    className="w-full p-3 rounded-xl text-xs bg-muted/30 border border-border focus:border-emerald-500 focus:outline-hidden font-medium"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground flex items-center justify-between">
                    <span>4. الأثر والمخاطر (Effect - 15 درجة):</span>
                    <span className="text-[10px] text-muted-foreground">تقدير المخاطر المالية والرقابية</span>
                  </label>
                  <textarea
                    rows={3}
                    value={writtenAnswers.effect}
                    onChange={(e) => setWrittenAnswers(prev => ({ ...prev, effect: e.target.value }))}
                    placeholder="بين أثر الفجوة على التدفق النقدي، تجميد السيولة، وتجاوز الصلاحيات..."
                    className="w-full p-3 rounded-xl text-xs bg-muted/30 border border-border focus:border-emerald-500 focus:outline-hidden font-medium"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-foreground flex items-center justify-between">
                  <span>5. التوصيات وخطة العمل (Recommendations & Action Plan - 20 درجة):</span>
                  <span className="text-[10px] text-muted-foreground">حلول جذرية مع مسؤول وتاريخ محدد</span>
                </label>
                <textarea
                  rows={3}
                  value={writtenAnswers.recommendations}
                  onChange={(e) => setWrittenAnswers(prev => ({ ...prev, recommendations: e.target.value }))}
                  placeholder="اكتب توصيات عملية قابلة للتنفيذ (تفعيل الضابط الآلي، تقارير أعمار السلف، تحديد المسؤول وتاريخ الإنجاز)..."
                  className="w-full p-3 rounded-xl text-xs bg-muted/30 border border-border focus:border-emerald-500 focus:outline-hidden font-medium"
                />
              </div>
            </div>

            {/* Model Solution & Grading Rubric View */}
            {showWrittenModelAnswer && (
              <div className="bg-emerald-500/10 p-6 rounded-3xl border border-emerald-500/30 space-y-5 animate-in fade-in duration-300">
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-3">
                  <h4 className="text-base font-black text-emerald-950 dark:text-emerald-100 flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                    مفتاح التصحيح المعتمد للملاحظة (Model Audit Finding):
                  </h4>
                  <span className="px-3 py-1 bg-emerald-500 text-slate-950 rounded-full text-xs font-black">
                    المجموع: 100 درجة (تحول إلى 5.0)
                  </span>
                </div>

                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="bg-card p-4 rounded-xl border border-border space-y-1">
                    <strong className="text-emerald-600 font-bold block">1. المعيار المرجعي (Criteria):</strong>
                    <p className="text-foreground">{WRITTEN_CASE_SCENARIO.modelAnswer.criteria}</p>
                  </div>

                  <div className="bg-card p-4 rounded-xl border border-border space-y-1">
                    <strong className="text-emerald-600 font-bold block">2. الحالة الفعلية (Condition):</strong>
                    <p className="text-foreground">{WRITTEN_CASE_SCENARIO.modelAnswer.condition}</p>
                  </div>

                  <div className="bg-card p-4 rounded-xl border border-border space-y-1">
                    <strong className="text-emerald-600 font-bold block">3. السبب الجذري (Root Cause):</strong>
                    <p className="text-foreground">{WRITTEN_CASE_SCENARIO.modelAnswer.cause}</p>
                  </div>

                  <div className="bg-card p-4 rounded-xl border border-border space-y-1">
                    <strong className="text-emerald-600 font-bold block">4. الأثر والمخاطر (Effect):</strong>
                    <p className="text-foreground">{WRITTEN_CASE_SCENARIO.modelAnswer.effect}</p>
                  </div>

                  <div className="bg-card p-4 rounded-xl border border-border space-y-1">
                    <strong className="text-emerald-600 font-bold block">5. التوصيات وخطة العمل (Recommendations & Action Plan):</strong>
                    <p className="text-foreground whitespace-pre-line">{WRITTEN_CASE_SCENARIO.modelAnswer.recommendations}</p>
                    <div className="mt-2 text-xs font-mono font-bold text-muted-foreground pt-2 border-t border-border">
                      {WRITTEN_CASE_SCENARIO.modelAnswer.actionPlan}
                    </div>
                  </div>
                </div>

                {/* 100-Point Grading Rubric Table */}
                <div className="pt-3 border-t border-emerald-500/20">
                  <h5 className="text-xs font-black text-foreground mb-2">مصفوفة توزيع الدرجات الـ 100:</h5>
                  <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-xs">
                    {WRITTEN_CASE_SCENARIO.gradingRubric.map((r, i) => (
                      <div key={i} className="bg-card p-2.5 rounded-xl border border-border space-y-1">
                        <span className="font-bold text-[11px] block">{r.item}</span>
                        <span className="font-mono font-black text-emerald-600">{r.maxScore} درجة</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 6: GLOSSARY & CHECKLISTS (الملحق و & هـ) */}
      {/* ========================================================================= */}
      {activeGuideTab === 'glossary_checklists' && (
        <div className="space-y-6">
          
          {/* Interviewer Checklists (الملحق هـ) */}
          <div className="bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-xs space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                <ListCheck className="w-3.5 h-3.5" /> الملحق هـ: قوائم التحقق للمُحاوِر
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-foreground">
                قوائم التحقق الإجرائية للمقابلة (قبل، أثناء، وبعد الجلسة)
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              
              {/* Before Interview */}
              <div className="bg-muted/30 p-5 rounded-2xl border border-border space-y-3">
                <h3 className="text-xs font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-wide flex items-center gap-1.5">
                  <CheckSquare className="w-4 h-4" /> 1. قبل بدء المقابلة:
                </h3>
                <div className="space-y-2 text-xs">
                  {[
                    "تثبيت المستوى المستهدف والأوزان والأسئلة لجميع المرشحين.",
                    "التأكد من إقرارات عدم وجود تضارب مصالح لأعضاء اللجنة.",
                    "مراجعة السيرة الذاتية وتحديد الفجوات ونقاط التحقق.",
                    "تجهيز وتكييف الحالات العملية مع قطاع المنظمة.",
                    "طباعة نماذج التقييم (الملحقان أ و ب) ومفتاح التصحيح.",
                    "حجز غرفة هادئة والتأكد من كفاية الوقت المخصص."
                  ].map((item, idx) => {
                    const id = `pre-${idx}`;
                    const isChecked = !!checkedItems[id];
                    return (
                      <div 
                        key={id}
                        onClick={() => toggleChecklist(id)}
                        className={cn(
                          "p-2.5 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5",
                          isChecked ? "bg-emerald-500/10 border-emerald-500 text-foreground font-bold" : "bg-card border-border text-muted-foreground"
                        )}
                      >
                        <input type="checkbox" checked={isChecked} onChange={() => {}} className="mt-0.5 accent-emerald-600" />
                        <span>{item}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* During Interview */}
              <div className="bg-muted/30 p-5 rounded-2xl border border-border space-y-3">
                <h3 className="text-xs font-black text-blue-700 dark:text-blue-400 uppercase tracking-wide flex items-center gap-1.5">
                  <Clock className="w-4 h-4" /> 2. أثناء إدارة المقابلة:
                </h3>
                <div className="space-y-2 text-xs">
                  {[
                    "الالتزام بالبروتوكول الزمني (90 دقيقة) وتوزيع أدوار اللجنة.",
                    "طرح الأسئلة بصيغتها المعتمدة دون تلميح مسبق للإجابة.",
                    "استخدام أسئلة المتابعة لسبر عمق الفهم والتجربة.",
                    "تدوين ما قاله المرشح والأدلة الفعلية وليس الانطباعات.",
                    "تقديم تلميح واحد فقط عند تجمد المرشح في الحالة العملية.",
                    "تجنب المقارنة بين المرشحين أثناء الجلسة وتأجيل الحكم."
                  ].map((item, idx) => {
                    const id = `during-${idx}`;
                    const isChecked = !!checkedItems[id];
                    return (
                      <div 
                        key={id}
                        onClick={() => toggleChecklist(id)}
                        className={cn(
                          "p-2.5 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5",
                          isChecked ? "bg-blue-500/10 border-blue-500 text-foreground font-bold" : "bg-card border-border text-muted-foreground"
                        )}
                      >
                        <input type="checkbox" checked={isChecked} onChange={() => {}} className="mt-0.5 accent-blue-600" />
                        <span>{item}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* After Interview */}
              <div className="bg-muted/30 p-5 rounded-2xl border border-border space-y-3">
                <h3 className="text-xs font-black text-purple-700 dark:text-purple-400 uppercase tracking-wide flex items-center gap-1.5">
                  <Award className="w-4 h-4" /> 3. بعد انتهاء المقابلة:
                </h3>
                <div className="space-y-2 text-xs">
                  {[
                    "تعبئة النموذج الفردي فوراً قبل أي نقاش جماعي بين الأعضاء.",
                    "حساب الدرجة الموزونة وتطبيق الحدود الدنيا للدرجات.",
                    "فحص حالات الرفض التلقائي الـ 6 وتوثيق انطباقها.",
                    "عقد جلسة معايرة للمناقشة بالأدلة عند فروق نقطة كاملة فأكثر.",
                    "توثيق سبب القرار في جملة واحدة وتوقيع النموذج الموحد.",
                    "حفظ الملفات وفق سياسة الاحتفاظ بالوثائق وسرية البيانات."
                  ].map((item, idx) => {
                    const id = `post-${idx}`;
                    const isChecked = !!checkedItems[id];
                    return (
                      <div 
                        key={id}
                        onClick={() => toggleChecklist(id)}
                        className={cn(
                          "p-2.5 rounded-xl border transition-all cursor-pointer flex items-start gap-2.5",
                          isChecked ? "bg-purple-500/10 border-purple-500 text-foreground font-bold" : "bg-card border-border text-muted-foreground"
                        )}
                      >
                        <input type="checkbox" checked={isChecked} onChange={() => {}} className="mt-0.5 accent-purple-600" />
                        <span>{item}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

            </div>
          </div>

          {/* Bilingual Terminology Glossary (الملحق و) */}
          <div className="bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-xs space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" /> الملحق و: مسرد المصطلحات المهنية
                </span>
                <h3 className="text-xl font-black text-foreground">
                  قاموس مصطلحات المراجعة والحوكمة (عربي - إنجليزي)
                </h3>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  value={glossarySearch}
                  onChange={(e) => setGlossarySearch(e.target.value)}
                  placeholder="ابحث في المصطلحات والمفاهيم..."
                  className="w-full pr-9 pl-3 py-2 rounded-xl text-xs bg-muted/40 border border-border focus:border-emerald-500 focus:outline-hidden font-medium"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {GLOSSARY_TERMS.filter(t => 
                glossarySearch.trim() === "" ||
                t.termAr.toLowerCase().includes(glossarySearch.toLowerCase()) ||
                t.termEn.toLowerCase().includes(glossarySearch.toLowerCase()) ||
                t.definition.toLowerCase().includes(glossarySearch.toLowerCase())
              ).map((term) => (
                <div key={term.id} className="bg-muted/30 p-4 rounded-2xl border border-border space-y-2 hover:border-emerald-500/30 transition-all">
                  <div className="space-y-0.5">
                    <h4 className="text-sm font-black text-foreground">{term.termAr}</h4>
                    <span className="text-xs font-mono font-bold text-emerald-600 block">{term.termEn}</span>
                  </div>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {term.definition}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Post-Hire 30-60-90 Onboarding Plan */}
          <div className="bg-card rounded-3xl p-6 sm:p-8 border border-border shadow-xs space-y-4">
            <h3 className="text-lg font-black text-foreground flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-emerald-600" /> خطة المتابعة والتأهيل بعد التعيين (30 و 60 و 90 يوماً)
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {POST_HIRE_PLAN.map((plan, pIdx) => (
                <div key={pIdx} className="bg-muted/30 p-5 rounded-2xl border border-border space-y-3">
                  <span className="px-3 py-1 bg-emerald-500/15 text-emerald-800 dark:text-emerald-200 rounded-lg text-xs font-black">
                    {plan.period}
                  </span>
                  <h4 className="text-sm font-black text-foreground">{plan.title}</h4>
                  <div className="space-y-1.5 text-xs">
                    <div>
                      <strong className="text-muted-foreground block text-[11px]">الأهداف والمخرجات:</strong>
                      <p className="text-foreground/90 font-medium leading-relaxed">{plan.goals}</p>
                    </div>
                    <div className="pt-2 border-t border-border">
                      <strong className="text-emerald-600 block text-[11px]">مؤشرات الإنجاز (KPIs):</strong>
                      <p className="text-foreground/90 font-bold">{plan.kpis}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
};
