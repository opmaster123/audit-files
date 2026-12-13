import React, { useState } from "react";
import { 
  Search, 
  Sparkles, 
  CheckCircle2, 
  XCircle, 
  HelpCircle, 
  Briefcase, 
  Layers, 
  Target, 
  ArrowRight,
  Filter,
  Copy,
  Check,
  Play
} from "lucide-react";
import { cn } from "@/lib/utils";
import { 
  SPECIALIZED_QUESTIONS_DB, 
  InterviewQuestion, 
  TrackCategory, 
  SeniorityLevel 
} from "@/data/interviewProSuite/specializedInterviewTracksData";

interface SpecializedQuestionBankProps {
  onStartSimulationWithQuestion?: (questionText: string, trackId: TrackCategory) => void;
  initialDomain?: TrackCategory;
  initialLevel?: SeniorityLevel;
}

export const SpecializedQuestionBank: React.FC<SpecializedQuestionBankProps> = ({
  onStartSimulationWithQuestion,
  initialDomain = "internal_audit",
  initialLevel = "senior"
}) => {
  const [selectedTrack, setSelectedTrack] = useState<TrackCategory | "all">(initialDomain);
  const [selectedLevel, setSelectedLevel] = useState<SeniorityLevel | "all">(initialLevel);
  const [selectedType, setSelectedType] = useState<"all" | "technical" | "behavioral" | "situational" | "case">("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [expandedQuestionId, setExpandedQuestionId] = useState<string | null>("ia-q1");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredQuestions = SPECIALIZED_QUESTIONS_DB.filter(q => {
    const matchesTrack = selectedTrack === "all" || q.track === selectedTrack;
    const matchesLevel = selectedLevel === "all" || q.level === selectedLevel;
    const matchesType = selectedType === "all" || q.type === selectedType;
    const matchesSearch = searchQuery.trim() === "" ||
      q.questionAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.questionEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.targetCompetency.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.frameworkRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesTrack && matchesLevel && matchesType && matchesSearch;
  });

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getDomainName = (id: TrackCategory): string => {
    switch(id) {
      case "cybersecurity": return "الأمن السيبراني وحماية الأصول";
      case "internal_audit": return "المراجعة الداخلية";
      case "governance_grc": return "الحوكمة والالتزام GRC";
      case "financial_analysis": return "التحليل المالي والنمذجة";
      case "executive_leadership": return "القيادة التنفيذية والمجالس";
      case "it_audit": return "مراجعة تقنية المعلومات IT Audit";
      case "risk_management": return "إدارة المخاطر المؤسسية ERM";
      case "finance_accounting": return "المحاسبة والإدارة المالية";
      default: return id;
    }
  };

  const getLevelLabel = (level: SeniorityLevel): string => {
    switch(level) {
      case "junior": return "مبتدئ / مساعد (Junior)";
      case "senior": return "أول / متخصص (Senior)";
      case "manager": return "مدير إدارة / رئيس قسم (Manager)";
      case "executive": return "رئيس تنفيذي / قيادي (Executive / CAE / CFO / CISO / CRO)";
      default: return level;
    }
  };

  const getTypeLabel = (type: InterviewQuestion["type"]): string => {
    switch(type) {
      case "technical": return "سؤال فني ومعياري";
      case "behavioral": return "سلوكي وكفاءات";
      case "situational": return "موقف عملي وتحدي";
      case "case": return "دراسة حالة";
      default: return type;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-card rounded-3xl border border-border p-6 md:p-8 space-y-4 shadow-xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="p-2 bg-emerald-500/15 text-emerald-700 rounded-xl border border-emerald-500/30">
                <Briefcase className="h-5 w-5 text-emerald-600" />
              </span>
              <h2 className="text-xl md:text-2xl font-black text-foreground">
                بنك الأسئلة التخصصية ونماذج الإجابة المعيارية (STAR Framework)
              </h2>
            </div>
            <p className="text-xs md:text-sm text-muted-foreground">
              مكتبة شاملة من الأسئلة التقنية، السلوكية، والمواقف الحرجة مع نماذج الإجابات المثالية والمؤشرات الخضراء والحمراء.
            </p>
          </div>

          <div className="flex items-center gap-2 bg-secondary/60 px-3.5 py-2 rounded-2xl border border-border">
            <Sparkles className="h-4 w-4 text-emerald-600" />
            <span className="text-xs font-bold text-foreground">
              {filteredQuestions.length} سؤال متاح
            </span>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
          {/* Domain Filter */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-muted-foreground block">المسار التخصصي:</label>
            <select
              value={selectedTrack}
              onChange={(e) => setSelectedTrack(e.target.value as TrackCategory | "all")}
              className="w-full bg-secondary/50 border border-border rounded-xl px-3 py-2 text-xs font-bold text-foreground outline-hidden focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">جميع المسارات التخصصية (All Tracks)</option>
              <option value="cybersecurity">🛡️ الأمن السيبراني (Cybersecurity)</option>
              <option value="internal_audit">📋 المراجعة الداخلية (Internal Audit)</option>
              <option value="governance_grc">⚖️ الحوكمة وإدارة الالتزام (GRC)</option>
              <option value="financial_analysis">📈 التحليل المالي والنمذجة (Financial Analysis)</option>
              <option value="executive_leadership">👑 القيادة التنفيذية والمجالس (Executive & Board)</option>
              <option value="it_audit">💻 مراجعة تقنية المعلومات (IT Audit)</option>
              <option value="risk_management">⚠️ إدارة المخاطر المؤسسية (Risk Management ERM)</option>
              <option value="finance_accounting">📊 المحاسبة والإدارة المالية (Finance & Accounting)</option>
            </select>
          </div>

          {/* Level Filter */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-muted-foreground block">المستوى الوظيفي:</label>
            <select
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value as SeniorityLevel | "all")}
              className="w-full bg-secondary/50 border border-border rounded-xl px-3 py-2 text-xs font-bold text-foreground outline-hidden focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">جميع المستويات (All Levels)</option>
              <option value="junior">مساعد / مبتدئ (Junior)</option>
              <option value="senior">أول / متخصص (Senior)</option>
              <option value="manager">مدير / رئيس قسم (Manager)</option>
              <option value="executive">رئيس تنفيذي / قيادي (Executive / CAE / CFO)</option>
            </select>
          </div>

          {/* Type Filter */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-muted-foreground block">نوع السؤال:</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as any)}
              className="w-full bg-secondary/50 border border-border rounded-xl px-3 py-2 text-xs font-bold text-foreground outline-hidden focus:ring-2 focus:ring-emerald-500"
            >
              <option value="all">كافة الأنواع</option>
              <option value="technical">أسئلة تقنية ومعيارية</option>
              <option value="behavioral">أسئلة سلوكية ومواقف</option>
              <option value="situational">مواقف عملية وضغوط</option>
              <option value="case">دراسات حالة ومشاكل</option>
            </select>
          </div>

          {/* Search Input */}
          <div className="space-y-1">
            <label className="text-[11px] font-bold text-muted-foreground block">بحث في الأسئلة والمعايير:</label>
            <div className="relative">
              <Search className="h-3.5 w-3.5 absolute right-3 top-3 text-muted-foreground" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث بمعيار، كفاءة، مصطلح..."
                className="w-full bg-secondary/50 border border-border rounded-xl pr-9 pl-3 py-2 text-xs font-bold text-foreground outline-hidden focus:ring-2 focus:ring-emerald-500 placeholder:text-muted-foreground"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-4">
        {filteredQuestions.length === 0 ? (
          <div className="bg-card rounded-3xl border border-border p-12 text-center space-y-3">
            <HelpCircle className="h-10 w-10 text-muted-foreground mx-auto" />
            <h3 className="text-base font-bold text-foreground">لا توجد أسئلة مطابقة لمعايير البحث المحددة</h3>
            <p className="text-xs text-muted-foreground">جرب تغيير المرشحات أو البحث بكلمات مفتاحية أخرى.</p>
          </div>
        ) : (
          filteredQuestions.map((q) => {
            const isExpanded = expandedQuestionId === q.id;

            return (
              <div 
                key={q.id}
                className={cn(
                  "bg-card rounded-3xl border transition-all duration-200 overflow-hidden shadow-xs",
                  isExpanded ? "border-emerald-500/40 ring-2 ring-emerald-500/10" : "border-border hover:border-emerald-500/30"
                )}
              >
                {/* Question Header Card */}
                <div 
                  onClick={() => setExpandedQuestionId(isExpanded ? null : q.id)}
                  className="p-5 md:p-6 cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 bg-card hover:bg-secondary/30 transition-colors"
                >
                  <div className="space-y-2 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-emerald-500/15 text-emerald-800 border border-emerald-500/30">
                        {getDomainName(q.track)}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-secondary text-secondary-foreground border border-border">
                        {getLevelLabel(q.level)}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-bold bg-teal-500/15 text-teal-800 border border-teal-500/30">
                        {getTypeLabel(q.type)}
                      </span>
                      <span className="px-2.5 py-0.5 rounded-lg text-[10px] font-mono font-bold bg-slate-500/10 text-slate-700 border border-slate-500/20">
                        {q.frameworkRef}
                      </span>
                    </div>

                    <h3 className="text-sm md:text-base font-black text-foreground leading-relaxed">
                      {q.questionAr}
                    </h3>
                    <p className="text-xs font-sans text-muted-foreground font-medium">
                      {q.questionEn}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-bold text-emerald-700 bg-emerald-500/10 px-3 py-1 rounded-xl border border-emerald-500/20">
                      الكفاءة: {q.targetCompetency}
                    </span>
                  </div>
                </div>

                {/* Expanded Details & STAR Breakdown */}
                {isExpanded && (
                  <div className="p-6 border-t border-border bg-secondary/15 space-y-6 animate-in fade-in duration-200">
                    
                    {/* Context / Strategy note */}
                    {q.context && (
                      <div className="p-3.5 bg-secondary/50 rounded-2xl border border-border text-xs text-muted-foreground font-medium leading-relaxed">
                        <span className="font-bold text-foreground block mb-0.5">سياق السؤال في المقابلة:</span>
                        {q.context}
                      </div>
                    )}

                    {/* Model Answer (STAR) */}
                    <div className="bg-card rounded-2xl border border-border p-5 space-y-4 shadow-xs">
                      <div className="flex items-center justify-between">
                        <h4 className="text-xs font-black text-foreground flex items-center gap-2">
                          <Target className="h-4 w-4 text-emerald-600" />
                          نموذج الإجابة القياسي الموصى به (STAR Model Answer):
                        </h4>
                        <button
                          onClick={() => handleCopy(q.id, `${q.questionAr}\n\nالإجابة بنموذج STAR:\n1. الموقف: ${q.starModelAnswer.situation}\n2. المهمة: ${q.starModelAnswer.task}\n3. الإجراء: ${q.starModelAnswer.action}\n4. النتيجة: ${q.starModelAnswer.result}`)}
                          className="text-[11px] font-bold text-muted-foreground hover:text-foreground flex items-center gap-1 bg-secondary px-2.5 py-1 rounded-lg border border-border cursor-pointer"
                        >
                          {copiedId === q.id ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                          {copiedId === q.id ? "تم النسخ" : "نسخ الإجابة"}
                        </button>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                        <div className="p-3.5 bg-secondary/40 rounded-xl border border-border space-y-1">
                          <span className="font-extrabold text-emerald-700 block">1. الموقف والسياق (Situation):</span>
                          <p className="text-muted-foreground leading-relaxed font-medium">{q.starModelAnswer.situation}</p>
                        </div>

                        <div className="p-3.5 bg-secondary/40 rounded-xl border border-border space-y-1">
                          <span className="font-extrabold text-teal-700 block">2. المهمة والتحدي (Task):</span>
                          <p className="text-muted-foreground leading-relaxed font-medium">{q.starModelAnswer.task}</p>
                        </div>

                        <div className="p-3.5 bg-secondary/40 rounded-xl border border-border space-y-1">
                          <span className="font-extrabold text-cyan-700 block">3. الإجراء المتخذ (Action):</span>
                          <p className="text-muted-foreground leading-relaxed font-medium">{q.starModelAnswer.action}</p>
                        </div>

                        <div className="p-3.5 bg-secondary/40 rounded-xl border border-border space-y-1">
                          <span className="font-extrabold text-emerald-800 block">4. النتيجة والأثر القيمي (Result):</span>
                          <p className="text-muted-foreground leading-relaxed font-medium">{q.starModelAnswer.result}</p>
                        </div>
                      </div>
                    </div>

                    {/* Red vs Green Flags Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      {/* Green Flags */}
                      <div className="bg-emerald-500/10 border border-emerald-500/25 rounded-2xl p-4 space-y-2">
                        <span className="font-extrabold text-emerald-800 flex items-center gap-1.5">
                          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                          المؤشرات الخضراء (ما يبحث عنه المقابل / Green Flags):
                        </span>
                        <ul className="space-y-1.5 list-disc list-inside text-emerald-950 font-medium">
                          {q.greenFlags.map((flag, idx) => (
                            <li key={idx}>{flag}</li>
                          ))}
                        </ul>
                      </div>

                      {/* Red Flags */}
                      <div className="bg-rose-500/10 border border-rose-500/25 rounded-2xl p-4 space-y-2">
                        <span className="font-extrabold text-rose-800 flex items-center gap-1.5">
                          <XCircle className="h-4 w-4 text-rose-600" />
                          المؤشرات الحمراء (أخطاء شائعة قاتلة يجب تجنبها / Red Flags):
                        </span>
                        <ul className="space-y-1.5 list-disc list-inside text-rose-950 font-medium">
                          {q.redFlags.map((flag, idx) => (
                            <li key={idx}>{flag}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Seniority Advice Note */}
                    {q.seniorityAdvice && (
                      <div className="p-3 bg-amber-500/10 border border-amber-500/25 rounded-xl text-xs text-amber-950 font-medium">
                        💡 <span className="font-bold">نصيحة بحسب المستوى:</span> {q.seniorityAdvice}
                      </div>
                    )}

                    {/* Quick Simulation Action */}
                    {onStartSimulationWithQuestion && (
                      <div className="pt-2 flex justify-end">
                        <button
                          onClick={() => onStartSimulationWithQuestion(q.questionAr, q.track)}
                          className="px-5 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-extrabold text-xs rounded-xl shadow-md shadow-emerald-600/20 transition-all flex items-center gap-2 cursor-pointer"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" />
                          محاكاة الإجابة على هذا السؤال في المقابلة التفاعلية ⚡
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};
