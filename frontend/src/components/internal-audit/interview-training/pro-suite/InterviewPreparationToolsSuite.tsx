// src/components/interview/InterviewPreparationToolsSuite.tsx
// Patent-Grade 12 Strategic Interview Prep Tools, CV vs JD Matcher, Yoodli Speech Coach & Salary Negotiation Suite

import React, { useRef, useState } from "react";
import {
  Briefcase, Search, Globe, Sparkles, ExternalLink, Award, FileText,
  DollarSign, Mic, MicOff, Users, Building, Target, CheckCircle2, AlertTriangle,
  Zap, BrainCircuit, ArrowUpRight, Check, Sliders, ChevronDown, ChevronUp,
  Layers, Lightbulb, Compass, Share2, MessageSquare, TrendingUp, Upload
} from "lucide-react";
import {
  INTERVIEW_PREP_TOOLS_DB,
  SAUDI_AUDIT_SALARY_BENCHMARKS,
  matchCvWithJobDescription,
  analyzeSpeechWithYoodliEngine,
  type InterviewPrepTool,
  type CVMatchResult,
  type YoodliSpeechAnalysisResult
} from "@/data/interviewProSuite/interviewPreparationToolkitEngine";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { useArabicSpeechInput } from "./useArabicSpeechInput";

interface InterviewPreparationToolsSuiteProps {
  activeSectorTitle?: string;
  selectedSeniorityLabel?: string;
  focusedKitMode?: boolean;
}

export function InterviewPreparationToolsSuite({
  activeSectorTitle,
  selectedSeniorityLabel,
  focusedKitMode = false,
}: InterviewPreparationToolsSuiteProps = {}) {
  const cvFileInputRef = useRef<HTMLInputElement>(null);
  const jdFileInputRef = useRef<HTMLInputElement>(null);
  const [activeInteractiveTab, setActiveInteractiveTab] = useState<
    "directory" | "cv_matcher" | "speech_coach" | "salary_benchmarks" | "research_compass"
  >(focusedKitMode ? "cv_matcher" : "directory");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedSalaryRoleId, setSelectedSalaryRoleId] = useState<string>("senior-auditor");

  // CV Matcher State
  const [cvInput, setCvInput] = useState<string>(
    "مراجع داخلي أول حاصل على شهادة CIA وخبرة 5 سنوات في مراجعة دورات المشتريات والرواتب وتطبيق أوراق عمل 5C وإطار COSO وتحليل البيانات بأداة PowerBI."
  );
  const [jdInput, setJdInput] = useState<string>(
    "مطلوب مراجع داخلي أول للعمل بشركة مدرجة. المتطلبات: معايير IIA 2024، إطار COSO، فصل المهام SOD، نظام حماية البيانات الشخصية PDPL، ضوابط الأمن السيبراني NCA، ورفع التقارير للجنة المراجعة."
  );
  const [cvMatchResult, setCvMatchResult] = useState<CVMatchResult | null>(() =>
    matchCvWithJobDescription(cvInput, jdInput)
  );

  // Yoodli Speech Coach State
  const [answerInput, setAnswerInput] = useState<string>(
    "في الحقيقة، خلال عملي في شركة التوزيع واجهنا ثغرة في دورة المشتريات حيث تم إنشاء موردين بدون التحقق من السجل التجاري. قمت بفحص عينة 100% من القيود واستخرجت 4 عقود مشبوهة بقيمة 1.8 مليون ريال، ورفعت تقريراً فورياً للجنة المراجعة مع خطة تصحيحية لأتمتة مطابقة الـ ZATCA، مما ساهم في استرداد المبالغ ومنع تكرار الثغرة."
  );
  const [speechAnalysis, setSpeechAnalysis] = useState<YoodliSpeechAnalysisResult | null>(() =>
    analyzeSpeechWithYoodliEngine(answerInput)
  );

  const coachVoiceInput = useArabicSpeechInput((spokenChunk) => {
    setAnswerInput((prev) => {
      const next = prev.trim() ? `${prev.trim()} ${spokenChunk}` : spokenChunk;
      setSpeechAnalysis(analyzeSpeechWithYoodliEngine(next));
      return next;
    });
  });

  const handleLoadTextFile = (
    e: React.ChangeEvent<HTMLInputElement>,
    setter: (text: string) => void,
    label: string
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const text = String(reader.result || "").trim();
      if (text) {
        setter(text);
        toast.success(`تم تحميل نص ${label} بنجاح`);
      } else {
        toast.warning("الملف فارغ أو غير نصي — انسخ النص مباشرة من المستند.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  };

  // Research Poll State
  const [pollChoice, setPollChoice] = useState<"company" | "interviewer" | "salary" | null>("interviewer");
  const [pollStats, setPollStats] = useState({ company: 34, interviewer: 46, salary: 20 });

  // Filter tools
  const filteredTools = INTERVIEW_PREP_TOOLS_DB.filter(tool => {
    const matchesCat = selectedCategory === "ALL" || tool.category === selectedCategory;
    const matchesSearch = searchQuery.trim() === "" ||
      tool.nameAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.nameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.taglineAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      tool.descriptionAr.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const handleRunCvMatch = () => {
    const result = matchCvWithJobDescription(cvInput, jdInput);
    setCvMatchResult(result);
    toast.success("تم تحليل الكلمات المفتاحية والأدلة الرقابية بنجاح!");
  };

  const handleRunSpeechAnalysis = () => {
    const result = analyzeSpeechWithYoodliEngine(answerInput);
    setSpeechAnalysis(result);
    toast.success("تم تحليل الإجابة ومستوى الإلقاء ونموذج STAR بنجاح!");
  };

  const handleVotePoll = (choice: "company" | "interviewer" | "salary") => {
    setPollChoice(choice);
    setPollStats(prev => ({
      ...prev,
      [choice]: prev[choice] + 1
    }));
    toast.success("شكراً لمشاركتك! تم تحديث إحصائيات بوصلة الاستعداد للمقابلات.");
  };

  const activeSalaryItem = SAUDI_AUDIT_SALARY_BENCHMARKS.find(s => s.roleId === selectedSalaryRoleId) || SAUDI_AUDIT_SALARY_BENCHMARKS[0];

  return (
    <div className="space-y-6 text-right font-sans" dir="rtl">
      
      {/* Header Banner */}
      {focusedKitMode ? (
        <div className="bg-white p-2 rounded-2xl border border-slate-200 flex items-center gap-2 flex-wrap print:hidden">
          {[
            { id: "cv_matcher", label: "1. فحص تطابق السيرة الذاتية مع الوظيفة (ATS)", icon: Target },
            { id: "salary_benchmarks", label: "2. سلم الرواتب ونطاق التفاوض المالي", icon: DollarSign },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveInteractiveTab(tab.id as any)}
              className={cn(
                "flex-1 min-w-[200px] flex items-center justify-center gap-2 px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer",
                activeInteractiveTab === tab.id
                  ? "bg-emerald-800 text-white shadow-2xs"
                  : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-950"
              )}
            >
              <tab.icon className="h-4 w-4 shrink-0" />
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      ) : (
      <div className="bg-gradient-to-r from-emerald-50/70 via-sky-50/50 to-slate-50 text-slate-900 p-6 sm:p-8 rounded-3xl border border-emerald-200/70 shadow-xs space-y-4 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div className="space-y-2">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-primary text-primary-foreground shadow-xs flex items-center gap-1.5">
                <BrainCircuit className="h-4 w-4" />
                حقيبة أدوات التحضير الاستراتيجي للمقابلات الوظيفية (12 Essential Prep Tools)
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800 border border-emerald-200">
                استخبارات السوق والروابط الحية 🇸🇦
              </span>
              {activeSectorTitle && (
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-white text-slate-800 border border-slate-300">
                  {activeSectorTitle}{selectedSeniorityLabel ? ` • ${selectedSeniorityLabel}` : ""}
                </span>
              )}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black tracking-tight text-slate-900">
              أدوات واستخبارات التميز في مقابلات المراجعة الداخلية والحوكمة
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 max-w-3xl leading-relaxed">
              دليلك العملي لفهم الوظيفة من السوق نفسه (تنقيب وجوب سكان)، استخبارات الشركة والمنافسين (كرانش بيس وذا أورج وسيميلار ويب)، دراسة فريق المقابلة (لينكد إن وجلاس دور)، محاكاة الذكاء الاصطناعي والإلقاء (شات جي بي تي ويودلي)، وتفاوض الرواتب بالسوق السعودي.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => setActiveInteractiveTab("cv_matcher")}
              className="px-4 py-2.5 rounded-xl bg-primary text-primary-foreground font-bold text-xs shadow-xs hover:bg-primary/90 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Target className="h-4 w-4" />
              مطابقة الـ CV مع الـ JD
            </button>
            <button
              onClick={() => setActiveInteractiveTab("speech_coach")}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white font-bold text-xs shadow-xs hover:bg-emerald-700 transition-all flex items-center gap-2 cursor-pointer"
            >
              <Mic className="h-4 w-4" />
              مدرب الإلقاء الصوتي STAR
            </button>
          </div>
        </div>

        {/* Quick Tabs Navigator */}
        <div className="flex items-center gap-2 pt-4 border-t border-border overflow-x-auto custom-scrollbar">
          {[
            { id: "directory", label: "دليل الأدوات الـ 12 المعتمدة (All Tools)", icon: Briefcase },
            { id: "cv_matcher", label: "مكتشف الكلمات المفتاحية والأدلة (Jobscan Engine)", icon: Target },
            { id: "speech_coach", label: "مدرب الصوت وتحليل الإجابات (Yoodli & STAR)", icon: Mic },
            { id: "salary_benchmarks", label: "سلم الرواتب والتفاوض المالي (Levels.fyi)", icon: DollarSign },
            { id: "research_compass", label: "بوصلة البحث واستبيان المقابلات", icon: Compass }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveInteractiveTab(tab.id as any)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all whitespace-nowrap cursor-pointer",
                activeInteractiveTab === tab.id
                  ? "bg-primary text-primary-foreground shadow-xs font-black"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              <tab.icon className="h-3.5 w-3.5" />
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 1: 12 TOOLS DIRECTORY & STRATEGY CARDS                            */}
      {/* ========================================================================= */}
      {activeInteractiveTab === "directory" && (
        <div className="space-y-6 animate-in fade-in duration-300">
          
          {/* Filters & Search Bar */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3 bg-card p-4 rounded-2xl border border-border shadow-xs">
            <div className="flex items-center gap-1.5 overflow-x-auto custom-scrollbar pb-1 sm:pb-0">
              {[
                { id: "ALL", label: "جميع الأدوات (12)" },
                { id: "فهم الوظيفة والسوق", label: "فهم الوظيفة والسوق" },
                { id: "استخبارات الشركة والمنافسين", label: "الشركة والمنافسين" },
                { id: "فهم فريق المقابلة", label: "فريق المقابلة" },
                { id: "محاكاة الذكاء الاصطناعي وتدريب الصوت", label: "الذكاء الاصطناعي والصوت" },
                { id: "التفاوض المالي والرواتب", label: "الرواتب والتفاوض" }
              ].map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={cn(
                    "px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap border cursor-pointer",
                    selectedCategory === cat.id
                      ? "bg-primary text-primary-foreground border-primary shadow-xs"
                      : "bg-secondary/60 text-secondary-foreground border-border hover:bg-secondary"
                  )}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="relative min-w-[240px]">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="بحث في الأدوات والروابط..."
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full pr-9 pl-3 py-1.5 rounded-xl border border-border bg-secondary/50 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>
          </div>

          {/* Tools Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTools.map((tool) => (
              <div
                key={tool.id}
                className="bg-card border border-border rounded-3xl p-5 shadow-xs space-y-4 flex flex-col justify-between hover:border-primary/50 transition-all group"
              >
                <div className="space-y-3">
                  <div className="flex justify-between items-start">
                    <span className="text-xs font-mono font-bold text-slate-500 bg-secondary px-2 py-0.5 rounded-full border border-border">
                      أداة #{tool.toolNumber}
                    </span>
                    <Badge className="text-xs bg-emerald-50 text-emerald-700 border-emerald-200">
                      {tool.badge}
                    </Badge>
                  </div>

                  <div>
                    <h3 className="text-base font-black text-foreground group-hover:text-primary transition-colors flex items-center gap-1.5">
                      {tool.nameAr}
                    </h3>
                    <span className="text-xs font-mono text-muted-foreground">{tool.nameEn}</span>
                  </div>

                  <p className="text-xs text-emerald-800 font-bold bg-emerald-50/70 p-2.5 rounded-xl border border-emerald-100">
                    💡 {tool.taglineAr}
                  </p>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {tool.descriptionAr}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-border">
                    <strong className="text-xs text-foreground block">خطوات التطبيق العملي:</strong>
                    <ul className="space-y-1 text-xs text-slate-500">
                      {tool.howToUseSteps.map((step, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <span className="h-4 w-4 rounded-full bg-secondary text-secondary-foreground text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 border border-border">
                            {idx + 1}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-border space-y-2">
                  <div className="text-xs text-emerald-800 bg-emerald-50 p-2 rounded-xl border border-emerald-100">
                    <strong>تطبيق المراجعة والحوكمة:</strong> {tool.keyAuditApplicationAr}
                  </div>

                  <a
                    href={tool.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2 bg-primary text-primary-foreground rounded-xl text-xs font-bold hover:bg-primary/90 transition-all flex items-center justify-center gap-1.5 shadow-xs cursor-pointer"
                  >
                    <span>فتح الأداة مباشرة</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 2: CV VS JD KEYWORD & EVIDENCE MATCHER (JOBSCAN)                  */}
      {/* ========================================================================= */}
      {activeInteractiveTab === "cv_matcher" && (
        <div className="bg-card border border-border rounded-3xl p-6 shadow-xs space-y-6 animate-in fade-in duration-300">
          <div className="border-b border-border pb-4">
            <h2 className="text-base font-black text-foreground flex items-center gap-2">
              <Target className="h-5 w-5 text-primary" />
              محلل تطابق السيرة الذاتية واكتشاف الكلمات المفتاحية والأدلة (Jobscan Simulator)
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">قارن نص سيرتك الذاتية مع الوصف الوظيفي المستهدف لاكتشاف المصطلحات الرقابية ونقاط الأدلة (Evidence) المطلوبة.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Input Inputs */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <label className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <FileText className="h-4 w-4 text-primary" />
                    نص سيرتك الذاتية أو ملخص خبراتك (CV Text / Summary):
                  </label>
                  <div>
                    <input
                      ref={cvFileInputRef}
                      type="file"
                      accept=".txt,.md,.csv"
                      onChange={(e) => handleLoadTextFile(e, setCvInput, "السيرة الذاتية")}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => cvFileInputRef.current?.click()}
                      className="px-2.5 py-1 rounded-lg bg-white border border-border hover:bg-emerald-50 text-[11px] font-bold text-slate-700 flex items-center gap-1 cursor-pointer"
                    >
                      <Upload className="h-3 w-3" />
                      <span>رفع ملف نصي</span>
                    </button>
                  </div>
                </div>
                <textarea
                  rows={4}
                  value={cvInput}
                  onChange={e => setCvInput(e.target.value)}
                  className="w-full p-3 rounded-2xl border border-border bg-secondary/50 text-xs text-foreground leading-relaxed focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <label className="text-xs font-bold text-foreground flex items-center gap-1.5">
                    <Briefcase className="h-4 w-4 text-amber-500" />
                    الوصف الوظيفي المستهدف (Job Description - JD):
                  </label>
                  <div>
                    <input
                      ref={jdFileInputRef}
                      type="file"
                      accept=".txt,.md,.csv"
                      onChange={(e) => handleLoadTextFile(e, setJdInput, "الوصف الوظيفي")}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => jdFileInputRef.current?.click()}
                      className="px-2.5 py-1 rounded-lg bg-white border border-border hover:bg-emerald-50 text-[11px] font-bold text-slate-700 flex items-center gap-1 cursor-pointer"
                    >
                      <Upload className="h-3 w-3" />
                      <span>رفع ملف نصي</span>
                    </button>
                  </div>
                </div>
                <textarea
                  rows={4}
                  value={jdInput}
                  onChange={e => setJdInput(e.target.value)}
                  className="w-full p-3 rounded-2xl border border-border bg-secondary/50 text-xs text-foreground leading-relaxed focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <button
                onClick={handleRunCvMatch}
                className="w-full py-3 bg-primary text-primary-foreground rounded-2xl text-xs font-bold shadow-xs hover:bg-primary/90 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="h-4 w-4" /> فحص التطابق واستخراج الكلمات المفتاحية والأدلة
              </button>
            </div>

            {/* Match Results & Talking Points */}
            <div className="bg-secondary/40 p-5 rounded-2xl border border-border space-y-4 flex flex-col justify-between">
              {cvMatchResult && (
                <div className="space-y-4">
                  <div className="flex justify-between items-center border-b border-border pb-3">
                    <div>
                      <span className="text-xs text-muted-foreground block">نسبة تطابق الكلمات المفتاحية:</span>
                      <h3 className="text-2xl font-black text-primary font-mono">{cvMatchResult.matchScorePercentage}%</h3>
                    </div>
                    <Badge className={cn("text-xs", cvMatchResult.matchScorePercentage >= 70 ? "bg-emerald-600 text-white" : "bg-amber-600 text-white")}>
                      {cvMatchResult.matchScorePercentage >= 70 ? "تطابق قوي جداً" : "يحتاج لدعم شفهي"}
                    </Badge>
                  </div>

                  {/* Matched Keywords */}
                  <div className="space-y-1.5">
                    <span className="text-xs font-bold text-emerald-800 block">المهارات والكلمات المتطابقة (نقاط قوتك):</span>
                    <div className="flex flex-wrap gap-1.5">
                      {cvMatchResult.matchedKeywords.map((kw, i) => (
                        <span key={i} className="text-xs bg-emerald-100 text-emerald-800 px-2.5 py-1 rounded-lg font-bold border border-emerald-200 flex items-center gap-1">
                          <Check className="h-3 w-3" /> {kw}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Missing Keywords & Evidence Guide */}
                  {cvMatchResult.missingKeywords.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <span className="text-xs font-bold text-rose-800 block">الكلمات المطلوبة في الـ JD وغير موجودة في سيرتك (جهز لها أدلة شفهية):</span>
                      <div className="space-y-2">
                        {cvMatchResult.missingKeywords.slice(0, 3).map((item, i) => (
                          <div key={i} className="p-2.5 rounded-xl bg-card border border-border space-y-1 shadow-xs">
                            <div className="flex justify-between items-center text-xs font-bold">
                              <span className="text-rose-600">{item.keyword}</span>
                              <Badge variant="outline" className="text-xs">{item.category}</Badge>
                            </div>
                            <p className="text-xs text-muted-foreground">{item.starRecommendationAr}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              <div className="text-xs text-muted-foreground bg-card p-3 rounded-xl border border-border shadow-xs">
                <strong>نصيحة المقابلة:</strong> كل كلمة مفتاحية ناقصة هي سؤال محتمل في المقابلة؛ تدرب على صياغة موقف واقعي (STAR) يثبت ممارستك لها عملياً.
              </div>
            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 3: YOODLI SPEECH COACH & ANSWER EVALUATOR                        */}
      {/* ========================================================================= */}
      {activeInteractiveTab === "speech_coach" && (
        <div className="bg-card border border-border rounded-3xl p-6 shadow-xs space-y-6 animate-in fade-in duration-300">
          <div className="border-b border-border pb-4">
            <h2 className="text-base font-black text-foreground flex items-center gap-2">
              <Mic className="h-5 w-5 text-emerald-600" />
              مدرب الصوت والإلقاء وتحليل الإجابات بالذكاء الاصطناعي (Yoodli Speech Coach)
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">اختبر إجابتك قبل المقابلة: تحليل الكلمات الزائدة (Filler Words)، مدة الإلقاء، وضوح الفكرة، وهيكل STAR.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            
            {/* Candidate Answer Box */}
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <label className="text-xs font-bold text-foreground">
                    تحدّث بالميكروفون أو اكتب إجابتك هنا{activeSectorTitle ? ` (${activeSectorTitle})` : ""}:
                  </label>
                  <button
                    type="button"
                    onClick={coachVoiceInput.toggleListening}
                    className={cn(
                      "px-3 py-1.5 rounded-xl border text-xs font-black flex items-center gap-1.5 cursor-pointer transition-all",
                      coachVoiceInput.isListening
                        ? "bg-rose-100 border-rose-400 text-rose-900 animate-pulse"
                        : "bg-emerald-50 border-emerald-300 text-emerald-900 hover:bg-emerald-100"
                    )}
                  >
                    {coachVoiceInput.isListening ? (
                      <>
                        <MicOff className="h-3.5 w-3.5 text-rose-700" />
                        <span>إيقاف التسجيل ({coachVoiceInput.elapsedSeconds}ث)</span>
                      </>
                    ) : (
                      <>
                        <Mic className="h-3.5 w-3.5 text-emerald-700" />
                        <span>ابدأ التحدث بالميكروفون (إملاء صوتي حي)</span>
                      </>
                    )}
                  </button>
                </div>
                <textarea
                  rows={7}
                  value={answerInput}
                  onChange={e => setAnswerInput(e.target.value)}
                  className="w-full p-3.5 rounded-2xl border border-border bg-secondary/50 text-xs text-foreground leading-relaxed focus:outline-none focus:ring-1 focus:ring-primary"
                />
              </div>

              <button
                onClick={handleRunSpeechAnalysis}
                className="w-full py-3 bg-emerald-600 text-white rounded-2xl text-xs font-bold shadow-xs hover:bg-emerald-700 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Zap className="h-4 w-4" /> فحص الإلقاء وهيكل STAR والكلمات الزائدة
              </button>
            </div>

            {/* Speech Analysis Results */}
            <div className="bg-secondary/40 p-5 rounded-2xl border border-border space-y-4">
              {speechAnalysis && (
                <div className="space-y-4">
                  {/* Metric Tiles */}
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-card p-3 rounded-xl border border-border text-center shadow-xs">
                      <span className="text-xs text-muted-foreground block">مدة الإلقاء المتوقعة</span>
                      <span className="text-lg font-black text-primary font-mono">{speechAnalysis.estimatedSpeechSeconds} ثانية</span>
                    </div>
                    <div className="bg-card p-3 rounded-xl border border-border text-center shadow-xs">
                      <span className="text-xs text-muted-foreground block">الكلمات الزائدة (Fillers)</span>
                      <span className={`text-lg font-black font-mono ${speechAnalysis.totalFillerWordsCount > 2 ? "text-rose-600" : "text-emerald-600"}`}>
                        {speechAnalysis.totalFillerWordsCount}
                      </span>
                    </div>
                    <div className="bg-card p-3 rounded-xl border border-border text-center shadow-xs">
                      <span className="text-xs text-muted-foreground block">قوة الأدلة والأرقام</span>
                      <span className="text-lg font-black text-emerald-600 font-mono">{speechAnalysis.evidenceAndMetricsScore}%</span>
                    </div>
                  </div>

                  {/* STAR Checklist */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-xs font-bold text-foreground block">اكتمال أركان منهجية STAR:</span>
                    <div className="grid grid-cols-2 gap-2 text-xs">
                      <div className={`p-2 rounded-lg border flex items-center gap-1.5 ${speechAnalysis.starFrameworkDetected.situation ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-secondary text-muted-foreground border-border"}`}>
                        <Check className="h-3.5 w-3.5" /> 1. الموقف (Situation)
                      </div>
                      <div className={`p-2 rounded-lg border flex items-center gap-1.5 ${speechAnalysis.starFrameworkDetected.task ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-secondary text-muted-foreground border-border"}`}>
                        <Check className="h-3.5 w-3.5" /> 2. المهمة (Task)
                      </div>
                      <div className={`p-2 rounded-lg border flex items-center gap-1.5 ${speechAnalysis.starFrameworkDetected.action ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-secondary text-muted-foreground border-border"}`}>
                        <Check className="h-3.5 w-3.5" /> 3. الإجراء (Action)
                      </div>
                      <div className={`p-2 rounded-lg border flex items-center gap-1.5 ${speechAnalysis.starFrameworkDetected.result ? "bg-emerald-50 text-emerald-800 border-emerald-200" : "bg-secondary text-muted-foreground border-border"}`}>
                        <Check className="h-3.5 w-3.5" /> 4. النتيجة (Result)
                      </div>
                    </div>
                  </div>

                  {/* Recommendations */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-xs font-bold text-foreground block">توجيهات مدرب الذكاء الاصطناعي:</span>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      {speechAnalysis.coachRecommendationsAr.map((rec, i) => (
                        <li key={i} className="p-2 bg-card rounded-xl border border-border shadow-xs">
                          {rec}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 4: SALARY BENCHMARK & NEGOTIATION PLAYBOOK                        */}
      {/* ========================================================================= */}
      {activeInteractiveTab === "salary_benchmarks" && (
        <div className="bg-card border border-border rounded-3xl p-6 shadow-xs space-y-6 animate-in fade-in duration-300">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 border-b border-border pb-4">
            <div>
              <h2 className="text-base font-black text-foreground flex items-center gap-2">
                <DollarSign className="h-5 w-5 text-emerald-600" />
                سلم الرواتب والتفاوض المالي للمراجعة بالسوق السعودي (Levels.fyi & Comparably)
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">ادخل جلسة التفاوض وأنت تعرف نطاق الرواتب والبدلات والمكافآت السنوية بثقة.</p>
            </div>

            <select
              value={selectedSalaryRoleId}
              onChange={e => setSelectedSalaryRoleId(e.target.value)}
              className="p-2.5 rounded-xl border border-border bg-secondary/60 text-xs font-bold text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              {SAUDI_AUDIT_SALARY_BENCHMARKS.map(s => (
                <option key={s.roleId} value={s.roleId}>{s.roleTitleAr}</option>
              ))}
            </select>
          </div>

          {/* Salary Breakdown Tiles */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="p-4 rounded-2xl bg-secondary/40 border border-border text-center space-y-1">
              <span className="text-xs text-muted-foreground block">شريحة البداية (25th Percentile)</span>
              <span className="text-xl font-black text-foreground font-mono">{activeSalaryItem.percentile25thSAR.toLocaleString()} ر.س</span>
              <span className="text-xs text-muted-foreground block">شهرياً شامل البدلات</span>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-center space-y-1">
              <span className="text-xs text-emerald-800 block font-bold">متوسط السوق (Median 50th)</span>
              <span className="text-2xl font-black text-emerald-700 font-mono">{activeSalaryItem.median50thSAR.toLocaleString()} ر.س</span>
              <span className="text-xs text-emerald-600 block">المعيار الذهبي للتفاوض</span>
            </div>

            <div className="p-4 rounded-2xl bg-secondary/40 border border-border text-center space-y-1">
              <span className="text-xs text-muted-foreground block">الشريحة المتقدمة (75th Percentile)</span>
              <span className="text-xl font-black text-emerald-600 font-mono">{activeSalaryItem.percentile75thSAR.toLocaleString()} ر.س</span>
              <span className="text-xs text-muted-foreground block">للشهادات المهنية العليا</span>
            </div>

            <div className="p-4 rounded-2xl bg-secondary/40 border border-border text-center space-y-1">
              <span className="text-xs text-muted-foreground block">الشركات الكبرى (90th Percentile)</span>
              <span className="text-xl font-black text-amber-600 font-mono">{activeSalaryItem.percentile90thSAR.toLocaleString()} ر.س</span>
              <span className="text-xs text-muted-foreground block">صناديق سيادية وبنوك</span>
            </div>
          </div>

          {/* Detailed Allowances & Negotiation Guide */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
            <div className="bg-secondary/40 p-5 rounded-2xl border border-border space-y-3">
              <h3 className="text-xs font-bold text-foreground">تفصيل الحزمة والمزايا المعتادة:</h3>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between p-2.5 bg-card rounded-xl border border-border shadow-xs">
                  <span className="text-muted-foreground">متوسط بدل السكن الشهري (25%):</span>
                  <strong className="font-mono text-foreground">{activeSalaryItem.housingAllowanceSAR.toLocaleString()} ر.س</strong>
                </div>
                <div className="flex justify-between p-2.5 bg-card rounded-xl border border-border shadow-xs">
                  <span className="text-muted-foreground">متوسط بدل النقل الشهري (10%):</span>
                  <strong className="font-mono text-foreground">{activeSalaryItem.transportAllowanceSAR.toLocaleString()} ر.س</strong>
                </div>
                <div className="flex justify-between p-2.5 bg-card rounded-xl border border-border shadow-xs">
                  <span className="text-muted-foreground">المكافأة السنوية المتوقعة (Performance Bonus):</span>
                  <strong className="font-mono text-emerald-600">{activeSalaryItem.annualBonusMonths} رواتب شهرية</strong>
                </div>
              </div>
            </div>

            <div className="bg-secondary/40 p-5 rounded-2xl border border-border space-y-3">
              <h3 className="text-xs font-bold text-foreground">تكتيكات التفاوض الذكي لهذا الدور:</h3>
              <ul className="space-y-2 text-xs text-muted-foreground">
                {activeSalaryItem.negotiationTipsAr.map((tip, i) => (
                  <li key={i} className="flex items-start gap-2 p-2 bg-card rounded-xl border border-border shadow-xs">
                    <span className="h-5 w-5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* SECTION 5: INTERVIEW RESEARCH COMPASS & READINESS POLL                     */}
      {/* ========================================================================= */}
      {activeInteractiveTab === "research_compass" && (
        <div className="bg-card border border-border rounded-3xl p-6 shadow-xs space-y-6 animate-in fade-in duration-300">
          <div className="border-b border-border pb-4">
            <h2 className="text-base font-black text-foreground flex items-center gap-2">
              <Compass className="h-5 w-5 text-primary" />
              بوصلة الاستعداد واستبيان أبحاث المقابلات (Interview Research Compass)
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">سؤال استقصائي: ما هي أكثر نقطة تدخل المقابلة دون بحث كافٍ عنها؟</p>
          </div>

          <div className="p-6 rounded-3xl bg-emerald-50/50 border border-emerald-100 space-y-6">
            <h3 className="text-sm font-black text-foreground text-center">
              "إيه أكتر حاجة غالبًا بتدخل الـInterview من غير ما تعمل عنها Research كفاية؟"
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {[
                { id: "company" as const, title: "1. استثمارات وتوسع الشركة", desc: "Crunchbase & The Org & Similarweb", icon: Building },
                { id: "interviewer" as const, title: "2. الشخص وفريق المقابلة", desc: "LinkedIn & Glassdoor", icon: Users },
                { id: "salary" as const, title: "3. الراتب ومستوى السوق", desc: "Levels.fyi & Comparably", icon: DollarSign }
              ].map(opt => (
                <button
                  key={opt.id}
                  onClick={() => handleVotePoll(opt.id)}
                  className={cn(
                    "p-5 rounded-2xl border text-center transition-all flex flex-col items-center justify-between space-y-2 cursor-pointer",
                    pollChoice === opt.id
                      ? "bg-primary text-primary-foreground border-primary shadow-xs ring-2 ring-primary/20"
                      : "bg-card text-foreground border-border hover:border-slate-300 shadow-xs"
                  )}
                >
                  <opt.icon className="h-6 w-6" />
                  <div>
                    <strong className="text-xs block">{opt.title}</strong>
                    <span className="text-xs opacity-75">{opt.desc}</span>
                  </div>
                  <span className="text-xs font-mono font-bold mt-2">
                    {pollStats[opt.id]}% من المراجعين
                  </span>
                </button>
              ))}
            </div>

            {/* Checklist Based on Selection */}
            <div className="bg-card p-5 rounded-2xl border border-border space-y-3 shadow-xs">
              <h4 className="text-xs font-black text-foreground flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                قائمة التحقق الذهبية قبل دخول أي مقابلة (Golden Pre-Interview Checklist):
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-muted-foreground">
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-secondary/50 border border-border">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <span>قراءة التقرير السنوي وقوائم الحوكمة للعام السابق.</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-secondary/50 border border-border">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <span>معرفة خلفية الـ Hiring Manager وتخصصه الأساسي في LinkedIn.</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-secondary/50 border border-border">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <span>تجهيز 3 قصص نجاح بهيكل STAR مدعومة بأرقام ووفورات ملموسة.</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded-xl bg-secondary/50 border border-border">
                  <span className="h-2 w-2 rounded-full bg-primary" />
                  <span>تحديد نطاق راتب واقعي متوافق مع مؤشرات Levels.fyi والسوق السعودي.</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
