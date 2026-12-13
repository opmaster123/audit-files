// frontend/src/components/internal-audit/interview-training/pro-suite/ExecutiveRolePlayAndQuizLab.tsx
import React, { useEffect, useState } from "react";
import {
  Award,
  BookOpen,
  Check,
  Copy,
  FileText,
  History,
  Layers,
  Mic,
  MicOff,
  Play,
  Printer,
  RotateCcw,
  Search,
  Send,
  ShieldCheck,
  Terminal,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  SPECIALIZED_CAREER_TRACKS,
  type SeniorityLevel,
  type TrackCategory,
} from "@/data/interviewProSuite/specializedInterviewTracksData";
import {
  CIA_PARTS_QUESTIONS_DB,
  evaluateExecutiveAnswer,
  type ChatMessage,
  type DetailedSavedSession,
  type FrameworkType,
  GOVERNANCE_FRAMEWORKS_FULL_DB,
  loadStoredProSessions,
  type Persona,
  type QuestionEvaluation,
  saveStoredProSession,
  SYSTEM_PROMPT_TEXT,
} from "./proSuiteTypes";
import { useArabicSpeechInput } from "./useArabicSpeechInput";

export type RolePlaySubTab = "simulation" | "standards" | "cia_quiz" | "history";

interface ExecutiveRolePlayAndQuizLabProps {
  initialSubTab?: RolePlaySubTab;
  initialTrack?: TrackCategory;
  initialLevel?: SeniorityLevel;
  initialTopicPrompt?: string;
  activeSectorTitle?: string;
  selectedSeniorityLabel?: string;
  onSessionsChange?: (sessions: DetailedSavedSession[]) => void;
}

export function ExecutiveRolePlayAndQuizLab({
  initialSubTab = "simulation",
  initialTrack = "internal_audit",
  initialLevel = "senior",
  initialTopicPrompt,
  activeSectorTitle,
  selectedSeniorityLabel,
  onSessionsChange,
}: ExecutiveRolePlayAndQuizLabProps) {
  const [subTab, setSubTab] = useState<RolePlaySubTab>(initialSubTab);
  const [activeTrackCategory, setActiveTrackCategory] = useState<TrackCategory>(initialTrack);
  const [activeSeniorityLevel, setActiveSeniorityLevel] = useState<SeniorityLevel>(initialLevel);
  const [persona, setPersona] = useState<Persona>("cae");
  const [soundEnabled, setSoundEnabled] = useState(false);

  useEffect(() => {
    setActiveSeniorityLevel(initialLevel);
  }, [initialLevel]);

  // Simulation state
  const [sessionStarted, setSessionStarted] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputAnswer, setInputAnswer] = useState("");
  const [isEvaluating, setIsEvaluating] = useState(false);

  // Standards explorer state
  const [selectedFrameworkCategory, setSelectedFrameworkCategory] =
    useState<FrameworkType>("iia_2024");
  const [searchFrameworkText, setSearchFrameworkText] = useState("");

  // Quiz state
  const [selectedCIAPartFilter, setSelectedCIAPartFilter] = useState<0 | 1 | 2 | 3>(0);
  const [quizAnswers, setQuizAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const speechDictation = useArabicSpeechInput((spokenChunk) => {
    setInputAnswer((prev) => (prev.trim() ? `${prev.trim()} ${spokenChunk}` : spokenChunk));
  });

  // History & Modals state
  const [savedSessions, setSavedSessions] = useState<DetailedSavedSession[]>(() =>
    loadStoredProSessions()
  );
  const [selectedSessionReport, setSelectedSessionReport] =
    useState<DetailedSavedSession | null>(null);
  const [showPromptModal, setShowPromptModal] = useState(false);
  const [promptCopied, setPromptCopied] = useState(false);

  const speakText = (text: string) => {
    if (!soundEnabled || typeof window === "undefined" || !("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "ar-SA";
      window.speechSynthesis.speak(utter);
    } catch {
      // ignore speech errors
    }
  };

  function getPersonaTitle(p: Persona): string {
    switch (p) {
      case "cae":
        return "الرئيس التنفيذي للمراجعة الداخلية (CAE)";
      case "committee_head":
        return "رئيس لجنة المراجعة بمجلس الإدارة";
      case "qaip_partner":
        return "شريك أول مراجعة وضمان الجودة (QAIP)";
      case "cfo_coo":
        return "المدير المالي والتنفيذي (CFO / COO)";
      case "ciso":
        return "الرئيس التنفيذي لأمن المعلومات (CISO)";
      case "cro":
        return "الرئيس التنفيذي لإدارة المخاطر (CRO)";
      case "grc_director":
        return "مدير عام الحوكمة والالتزام (GRC Director)";
      case "it_audit_head":
        return "رئيس قطاع مراجعة نظم المعلومات (Head of IT Audit)";
      default:
        return p;
    }
  }

  const startNewSession = (
    initialTopic?: string,
    targetTrack?: TrackCategory,
    targetSeniority?: SeniorityLevel,
    targetPersona?: Persona
  ) => {
    const effTrack = targetTrack || activeTrackCategory;
    const effSeniority = targetSeniority || activeSeniorityLevel;
    const effPersona =
      targetPersona ||
      (effTrack === "cybersecurity"
        ? "ciso"
        : effTrack === "governance_grc"
        ? "grc_director"
        : effTrack === "financial_analysis"
        ? "cfo_coo"
        : effTrack === "executive_leadership"
        ? "committee_head"
        : effTrack === "it_audit"
        ? "it_audit_head"
        : effTrack === "risk_management"
        ? "cro"
        : effTrack === "finance_accounting"
        ? "cfo_coo"
        : "cae");

    setActiveTrackCategory(effTrack);
    setActiveSeniorityLevel(effSeniority);
    setPersona(effPersona);
    setSubTab("simulation");
    setSessionStarted(true);
    setMessages([]);
    if (initialTopic) {
      setInputAnswer(initialTopic);
    }

    const currentTrack = SPECIALIZED_CAREER_TRACKS.find((t) => t.id === effTrack);
    const personaTitle = getPersonaTitle(effPersona);

    const greeting = `مرحباً بك في هذه المقابلة التخصصية رفيعة المستوى مع **${personaTitle}**.

🎯 مسار المقابلة المستهدف: **${currentTrack?.titleAr || "المراجعة والحوكمة"}**
🎖️ المستوى الوظيفي: **${effSeniority.toUpperCase()}**

سأقوم باختبار كفاءاتك الفنية والسلوكية وتحليل ردودك وفق الأطر المهنية المعيارية (STAR Framework & IIA 2024).

📌 **للبدء: كيف تستعد للرد على التحديات والمواقف المهنية في هذا المنصب؟ أو اكتب إجابتك حول الحالة أو السؤال المختار أدناه.**`;

    const initialMsg: ChatMessage = {
      id: "msg-1",
      sender: "ai",
      text: greeting,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages([initialMsg]);
    speakText("مرحباً بك في جلسة المقابلة التخصصية، لنبدأ بالتقييم المهني.");
  };

  useEffect(() => {
    if (initialTopicPrompt && initialTopicPrompt.trim().length > 0) {
      startNewSession(initialTopicPrompt, initialTrack, initialLevel);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialTopicPrompt]);

  const jumpToFrameworkItem = (standardRef: string) => {
    if (standardRef.includes("COSO")) {
      setSelectedFrameworkCategory("coso_internal_control");
    } else if (standardRef.includes("حوكمة") || standardRef.includes("المحلية")) {
      setSelectedFrameworkCategory("local_governance");
    } else if (standardRef.includes("ثلاثة") || standardRef.includes("Lines")) {
      setSelectedFrameworkCategory("three_lines_model");
    } else {
      setSelectedFrameworkCategory("iia_2024");
    }
    setSubTab("standards");
  };

  const handleSendAnswer = () => {
    if (!inputAnswer.trim() || isEvaluating) return;

    const userText = inputAnswer.trim();
    setInputAnswer("");

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: userText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setIsEvaluating(true);

    const trackTitle =
      SPECIALIZED_CAREER_TRACKS.find((t) => t.id === activeTrackCategory)?.titleAr ||
      "المراجعة والحوكمة";

    setTimeout(() => {
      const turnIdx = Math.floor(messages.length / 2);
      const evalData: QuestionEvaluation = evaluateExecutiveAnswer(
        userText,
        persona,
        trackTitle,
        turnIdx,
        activeSectorTitle
      );

      let responseContent = evalData.analysisSummary || "";

      if (userText.includes("النور") || (userText.includes("مشتريات") && userText.includes("40%"))) {
        responseContent = `### تحليل المقابل والمدقق الداخلي (${evalData.score} / 10):
1. **الشك المهني**: زيادة 40% دون مبرر تجاري + قيام مدير المشتريات بإنشاء المورد وتوقيع أوامر الشراء له = **جرس إنذار أحمر (Red Flag)** لتضارب المصالح أو وجود مورد وهمي (Shell Company).
2. **التفكير المبني على المخاطر**: الخطر الجوهري هو التسريب المالي ومخاطر الاحتيال (Fraud Risk).
3. **تقييم بيئة الرقابة**: خلل جسيم في **فصل المهام (Segregation of Duties - SoD)** بين إدارة بيانات الموردين واعتماد الشراء.
4. **التوصيات العلاجية**: نقل صلاحية إدارة ملفات الموردين فوراً لجهة مستقلة، وتفعيل System-enforced SoD والمطابقة الثلاثية في نظام ERP.

---
### سؤال متابعة:
«${evalData.followUpQuestion || ""}»`;
      }

      const aiMsg: ChatMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        text: responseContent,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        evaluation: evalData,
      };

      setMessages((prev) => [...prev, aiMsg]);
      setIsEvaluating(false);
      speakText(responseContent.substring(0, 150));

      const newHistoryItem: DetailedSavedSession = {
        id: `sim-sess-${Date.now()}`,
        date: new Date().toLocaleString("sv-SE").replace(" ", " "),
        role: `${trackTitle}${activeSectorTitle ? ` • ${activeSectorTitle}` : ""} (${
          selectedSeniorityLabel || activeSeniorityLevel
        })`,
        persona: getPersonaTitle(persona),
        domain: activeTrackCategory,
        score: evalData.score,
        questionsCount: messages.length + 2,
        readinessStatus:
          evalData.score >= 8
            ? "جاهز للتنفيذ"
            : evalData.score >= 6
            ? "مستعد مع توصيات"
            : "بحاجة للتطوير",
        strengths: evalData.strengths,
        improvements: evalData.improvements,
        coveredStandards: [evalData.standardRef],
        frameworkCoverage: {
          iia2024: evalData.criteriaSignals?.standardsRef ? 95 : 70,
          coso: evalData.criteriaSignals?.riskRootCause ? 92 : 68,
          threeLines: evalData.criteriaSignals?.auditAction ? 90 : 65,
          localGovernance: 85,
        },
        summary: `تقييم موضوعي في مسار: ${trackTitle}${
          activeSectorTitle ? ` (${activeSectorTitle})` : ""
        } — الدرجة ${evalData.score}/10.`,
      };

      const updatedSessions = saveStoredProSession(newHistoryItem);
      setSavedSessions(updatedSessions);
      onSessionsChange?.(updatedSessions);
    }, 550);
  };

  const filteredFrameworkList = GOVERNANCE_FRAMEWORKS_FULL_DB.filter((fw) => {
    const matchesCat = selectedFrameworkCategory === fw.category;
    const matchesSearch =
      searchFrameworkText.trim() === "" ||
      fw.titleAr.toLowerCase().includes(searchFrameworkText.toLowerCase()) ||
      fw.titleEn.toLowerCase().includes(searchFrameworkText.toLowerCase()) ||
      fw.summary.toLowerCase().includes(searchFrameworkText.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const filteredQuizQuestions = CIA_PARTS_QUESTIONS_DB.filter(
    (q) => selectedCIAPartFilter === 0 || q.partId === selectedCIAPartFilter
  );
  const answeredQuizCount = filteredQuizQuestions.filter(
    (q) => quizAnswers[q.id] !== undefined
  ).length;
  const correctQuizCount = filteredQuizQuestions.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  return (
    <div className="space-y-5 text-right" dir="rtl">
      {/* شريط التبويبات الداخلية والأدوات */}
      <div className="bg-card rounded-2xl border border-border p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-3 shadow-2xs">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSubTab("simulation")}
            className={cn(
              "px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5",
              subTab === "simulation"
                ? "bg-emerald-700 text-white shadow-xs"
                : "bg-secondary text-secondary-foreground hover:bg-emerald-50"
            )}
          >
            <Play className="h-3.5 w-3.5" />
            <span>محاكاة اللجان (8 شخصيات)</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("standards")}
            className={cn(
              "px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5",
              subTab === "standards"
                ? "bg-emerald-700 text-white shadow-xs"
                : "bg-secondary text-secondary-foreground hover:bg-emerald-50"
            )}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>مكتبة المعايير والحوكمة</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("cia_quiz")}
            className={cn(
              "px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5",
              subTab === "cia_quiz"
                ? "bg-emerald-700 text-white shadow-xs"
                : "bg-secondary text-secondary-foreground hover:bg-emerald-50"
            )}
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>اختبار CIA والحوكمة</span>
          </button>
          <button
            type="button"
            onClick={() => setSubTab("history")}
            className={cn(
              "px-3.5 py-2 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5",
              subTab === "history"
                ? "bg-emerald-700 text-white shadow-xs"
                : "bg-secondary text-secondary-foreground hover:bg-emerald-50"
            )}
          >
            <History className="h-3.5 w-3.5" />
            <span>سجل الجلسات ({savedSessions.length})</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setSoundEnabled((v) => !v)}
            className={cn(
              "px-3 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors",
              soundEnabled
                ? "bg-emerald-50 border-emerald-300 text-emerald-900"
                : "bg-white border-border text-slate-600"
            )}
          >
            {soundEnabled ? <Volume2 className="h-3.5 w-3.5" /> : <VolumeX className="h-3.5 w-3.5" />}
            <span>القراءة الصوتية</span>
          </button>

          <button
            type="button"
            onClick={() => setShowPromptModal(true)}
            className="px-3 py-1.5 rounded-xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-colors"
          >
            <Terminal className="h-3.5 w-3.5 text-amber-700" />
            <span>برومبت النظام (CAE)</span>
          </button>
        </div>
      </div>

      {/* 1. محاكاة اللجان التنفيذية */}
      {subTab === "simulation" && (
        <div className="space-y-5">
          {!sessionStarted ? (
            <div className="bg-card rounded-3xl border border-border p-6 sm:p-8 space-y-6 text-center shadow-xs">
              <div className="max-w-2xl mx-auto space-y-3">
                <h2 className="text-xl sm:text-2xl font-black text-foreground">
                  إعداد جلسة المحاكاة التفاعلية مع اللجان والقيادات (AI Role-Play)
                </h2>
                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed font-medium">
                  اختر المسار التخصصي، والمستوى الوظيفي، وشخصية المقابل القيادي لبدء محاكاة واقعية مع تقييم فوري وأسئلة متابعة.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-right pt-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground block">
                      المسار التخصصي:
                    </label>
                    <select
                      value={activeTrackCategory}
                      onChange={(e) => setActiveTrackCategory(e.target.value as TrackCategory)}
                      className="w-full bg-secondary border border-border rounded-xl p-2.5 text-xs text-foreground outline-hidden focus:ring-2 focus:ring-emerald-500 font-bold"
                    >
                      {SPECIALIZED_CAREER_TRACKS.map((t) => (
                        <option key={t.id} value={t.id}>
                          {t.titleAr}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground block">
                      المستوى الوظيفي:
                    </label>
                    <select
                      value={activeSeniorityLevel}
                      onChange={(e) => setActiveSeniorityLevel(e.target.value as SeniorityLevel)}
                      className="w-full bg-secondary border border-border rounded-xl p-2.5 text-xs text-foreground outline-hidden focus:ring-2 focus:ring-emerald-500 font-bold"
                    >
                      <option value="junior">مساعد / مبتدئ (Junior)</option>
                      <option value="senior">أول / متخصص (Senior)</option>
                      <option value="manager">مدير إدارة (Manager)</option>
                      <option value="executive">رئيس تنفيذي / مجلس إدارة (C-Suite)</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground block">
                      شخصية المقابل (Interviewer Persona):
                    </label>
                    <select
                      value={persona}
                      onChange={(e) => setPersona(e.target.value as Persona)}
                      className="w-full bg-secondary border border-border rounded-xl p-2.5 text-xs text-foreground outline-hidden focus:ring-2 focus:ring-emerald-500 font-bold"
                    >
                      <option value="cae">الرئيس التنفيذي للمراجعة (CAE)</option>
                      <option value="committee_head">رئيس لجنة المراجعة والحوكمة</option>
                      <option value="cfo_coo">المدير المالي والتنفيذي (CFO/COO)</option>
                      <option value="ciso">الرئيس التنفيذي لأمن المعلومات (CISO)</option>
                      <option value="cro">الرئيس التنفيذي لإدارة المخاطر (CRO)</option>
                      <option value="grc_director">مدير عام الحوكمة والالتزام (GRC Director)</option>
                      <option value="it_audit_head">رئيس قطاع مراجعة IT (Head of IT Audit)</option>
                      <option value="qaip_partner">شريك أول فحص وضمان الجودة (QAIP)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="pt-2 flex justify-center">
                <button
                  type="button"
                  onClick={() => startNewSession()}
                  className="px-7 py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-black rounded-2xl text-sm shadow-md transition-all cursor-pointer flex items-center gap-2"
                >
                  <Play className="h-4 w-4 fill-current" />
                  <span>بدء جلسة المقابلة الحية الآن</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-card rounded-3xl border border-border p-5 sm:p-6 space-y-4 shadow-xs max-w-4xl mx-auto">
              <div className="flex items-center justify-between flex-wrap gap-2 pb-3 border-b border-border text-xs">
                <span className="font-bold text-foreground flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
                  جلسة المقابلة الحية —{" "}
                  {SPECIALIZED_CAREER_TRACKS.find((t) => t.id === activeTrackCategory)?.titleAr} (
                  {activeSeniorityLevel.toUpperCase()})
                </span>
                <div className="flex items-center gap-2">
                  <span className="text-emerald-800 font-bold bg-emerald-500/15 px-2.5 py-1 rounded-lg border border-emerald-500/30">
                    المقابل: {getPersonaTitle(persona)}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSessionStarted(false)}
                    className="text-xs text-muted-foreground hover:text-foreground underline cursor-pointer"
                  >
                    إنهاء وإعادة الضبط
                  </button>
                </div>
              </div>

              <div className="space-y-4 max-h-[460px] overflow-y-auto p-4 bg-secondary/30 rounded-2xl border border-border">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={cn(
                      "p-4 rounded-2xl text-xs leading-relaxed space-y-2 max-w-[88%]",
                      msg.sender === "ai"
                        ? "bg-card text-foreground border border-border shadow-xs mr-auto"
                        : "bg-gradient-to-r from-teal-700 to-emerald-700 text-white border border-teal-800 ml-auto shadow-md"
                    )}
                  >
                    <div
                      className={cn(
                        "flex items-center justify-between text-[10px] pb-1 border-b",
                        msg.sender === "ai"
                          ? "text-muted-foreground border-border"
                          : "text-teal-100 border-white/15"
                      )}
                    >
                      <span className="font-bold">
                        {msg.sender === "ai" ? getPersonaTitle(persona) : "المرشح (أنت)"}
                      </span>
                      <span>{msg.timestamp}</span>
                    </div>

                    <p className="whitespace-pre-wrap">{msg.text}</p>

                    {msg.evaluation && (
                      <div className="mt-3 p-3.5 bg-secondary/50 rounded-xl border border-border space-y-2 text-[11px]">
                        <span className="font-black text-emerald-700 block">
                          التقييم الفوري: {msg.evaluation.score} / 10
                        </span>
                        <span className="text-emerald-800 block font-bold">
                          ● نقاط القوة: {msg.evaluation.strengths[0]}
                        </span>
                        <span className="text-amber-700 block font-bold">
                          ▲ للتحسين: {msg.evaluation.improvements[0]}
                        </span>
                        <div className="pt-1 flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              jumpToFrameworkItem(msg.evaluation?.standardRef || "المعيار 1.1")
                            }
                            className="px-2.5 py-1 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-800 font-bold text-[10px] rounded-lg border border-emerald-500/30 transition-all flex items-center gap-1 cursor-pointer"
                          >
                            <BookOpen className="h-3 w-3" />
                            <span>المرجع: {msg.evaluation.standardRef}</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-1">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="text-[11px] font-bold text-muted-foreground">
                    سيناريوهات مقترحة وسريعة:
                  </span>
                  {[
                    "تضارب مصالح في دورة المشتريات وزيادة 40%",
                    "شبهة موظفين وهميين في فرع ناءٍ",
                    "مخزون راكد منذ 14 شهراً وتضخم الأصول",
                  ].map((scenText, idx) => (
                    <button
                      type="button"
                      key={idx}
                      onClick={() => setInputAnswer(scenText)}
                      className="px-2.5 py-1 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-900 rounded-lg border border-emerald-500/25 text-[11px] font-bold transition-all cursor-pointer"
                    >
                      {scenText}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={speechDictation.toggleListening}
                    title={
                      speechDictation.isListening
                        ? "إيقاف الإملاء الصوتي"
                        : "الإملاء الصوتي بالميكروفون"
                    }
                    className={cn(
                      "px-3 py-3 rounded-2xl border text-xs font-bold flex items-center gap-1.5 cursor-pointer transition-all shrink-0",
                      speechDictation.isListening
                        ? "bg-rose-50 border-rose-400 text-rose-800 animate-pulse"
                        : "bg-white border-border text-slate-700 hover:bg-emerald-50 hover:border-emerald-300"
                    )}
                  >
                    {speechDictation.isListening ? (
                      <>
                        <MicOff className="h-4 w-4 text-rose-600" />
                        <span className="hidden sm:inline font-mono">
                          {speechDictation.elapsedSeconds}ث
                        </span>
                      </>
                    ) : (
                      <>
                        <Mic className="h-4 w-4 text-emerald-700" />
                        <span className="hidden sm:inline">ميكروفون</span>
                      </>
                    )}
                  </button>
                  <input
                    type="text"
                    value={inputAnswer}
                    onChange={(e) => setInputAnswer(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSendAnswer()}
                    placeholder="اكتب إجابتك أو تحدث بالميكروفون..."
                    className="flex-1 bg-secondary/50 border border-border text-foreground rounded-2xl px-4 py-3 text-xs outline-hidden focus:ring-2 focus:ring-emerald-500 font-bold placeholder:text-muted-foreground"
                  />
                  <button
                    type="button"
                    onClick={handleSendAnswer}
                    disabled={isEvaluating}
                    className="p-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl hover:from-emerald-500 hover:to-teal-500 transition-all cursor-pointer shadow-md"
                  >
                    <Send className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 2. مكتبة المعايير والأطر التنظيمية */}
      {subTab === "standards" && (
        <div className="bg-card rounded-3xl border border-border p-6 space-y-5 shadow-xs">
          <div className="pb-3 border-b border-border">
            <h2 className="text-xl font-black text-foreground">
              مكتبة أطر المعايير والرقابة والحوكمة المترابطة
            </h2>
            <p className="text-xs text-muted-foreground mt-1 font-medium">
              استكشف معايير IIA 2024، ومصفوفة COSO، ونموذج الخطوط الثلاثة، واللوائح المحلية
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                ["iia_2024", "معايير IIA 2024"],
                ["coso_internal_control", "إطار COSO 2013 للرقابة"],
                ["three_lines_model", "نموذج الخطوط الثلاثة (IIA)"],
                ["local_governance", "لوائح الحوكمة المحلية"],
              ] as [FrameworkType, string][]
            ).map(([catKey, label]) => (
              <button
                type="button"
                key={catKey}
                onClick={() => setSelectedFrameworkCategory(catKey)}
                className={cn(
                  "px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer",
                  selectedFrameworkCategory === catKey
                    ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm"
                    : "bg-secondary text-secondary-foreground border border-border hover:text-foreground"
                )}
              >
                {label}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="h-4 w-4 absolute right-3.5 top-3 text-muted-foreground" />
            <input
              type="text"
              value={searchFrameworkText}
              onChange={(e) => setSearchFrameworkText(e.target.value)}
              placeholder="ابحث في الأطر والمعايير والمبادئ الرقابية..."
              className="w-full bg-secondary/50 border border-border text-foreground rounded-xl pr-10 pl-4 py-2.5 text-xs outline-hidden focus:ring-2 focus:ring-emerald-500 font-bold"
            />
          </div>

          <div className="space-y-4">
            {filteredFrameworkList.map((fw) => (
              <div
                key={fw.id}
                className="bg-secondary/30 border border-border rounded-2xl p-5 space-y-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 bg-emerald-500/15 text-emerald-800 font-mono font-bold text-xs rounded-lg border border-emerald-500/30">
                      {fw.number}
                    </span>
                    <h3 className="font-extrabold text-base text-foreground">{fw.titleAr}</h3>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">{fw.titleEn}</span>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed font-medium">
                  {fw.summary}
                </p>

                <div className="bg-card p-4 rounded-xl border border-border space-y-1 text-xs">
                  <span className="font-bold text-emerald-700 block">
                    الضوابط والمحتويات الرئيسية:
                  </span>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1 font-medium">
                    {fw.keyControls.map((ctrl, idx) => (
                      <li key={idx}>{ctrl}</li>
                    ))}
                  </ul>
                </div>

                <div className="pt-1 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => startNewSession(`المناقشة المعيارية حول: ${fw.titleAr}`)}
                    className="px-4 py-2 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-black rounded-xl text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>بدء مقابلة حول {fw.number}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. اختبار CIA والحوكمة */}
      {subTab === "cia_quiz" && (
        <div className="max-w-4xl mx-auto bg-card rounded-3xl border border-border p-6 space-y-4 shadow-xs">
          <div className="flex justify-between items-center pb-2 border-b border-border">
            <h2 className="text-xl font-black text-foreground">
              اختبارات المعايير وإطار COSO والحوكمة المحلية
            </h2>
            <span className="px-3 py-1 bg-emerald-500/15 text-emerald-800 rounded-full text-xs font-bold border border-emerald-500/30">
              {quizSubmitted
                ? `النتيجة: ${correctQuizCount} / ${filteredQuizQuestions.length}`
                : `التقدم: ${answeredQuizCount} / ${filteredQuizQuestions.length}`}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-1 pb-2">
            <div className="flex flex-wrap items-center gap-2">
              {[
                { id: 0 as const, label: `جميع الأجزاء (${CIA_PARTS_QUESTIONS_DB.length})` },
                { id: 1 as const, label: "الجزء 1: الأساسيات والرقابة (9)" },
                { id: 2 as const, label: "الجزء 2: الممارسة الميدانية والاحتيال (9)" },
                { id: 3 as const, label: "الجزء 3: الأعمال والحوكمة والتقنية (9)" },
              ].map((flt) => (
                <button
                  type="button"
                  key={flt.id}
                  onClick={() => {
                    setSelectedCIAPartFilter(flt.id);
                    setQuizSubmitted(false);
                  }}
                  className={cn(
                    "px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer",
                    selectedCIAPartFilter === flt.id
                      ? "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-xs"
                      : "bg-secondary text-secondary-foreground border border-border"
                  )}
                >
                  {flt.label}
                </button>
              ))}
            </div>

            {quizSubmitted && (
              <button
                type="button"
                onClick={() => {
                  setQuizAnswers({});
                  setQuizSubmitted(false);
                }}
                className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>إعادة الاختبار</span>
              </button>
            )}
          </div>

          <div className="space-y-5">
            {filteredQuizQuestions.map((q, idx) => (
              <div key={q.id} className="bg-secondary/30 border border-border p-5 rounded-2xl space-y-3">
                <div className="flex items-center justify-between text-xs pb-2 border-b border-border">
                  <span className="text-emerald-800 font-bold">
                    {q.frameworkLabel} — {q.domainLabel}
                  </span>
                  <button
                    type="button"
                    onClick={() => jumpToFrameworkItem(q.standardRef)}
                    className="text-emerald-700 font-mono font-bold flex items-center gap-1 hover:underline cursor-pointer"
                  >
                    <BookOpen className="h-3 w-3" />
                    <span>{q.standardRef}</span>
                  </button>
                </div>

                <h3 className="font-bold text-sm text-foreground">
                  {idx + 1}. {q.question}
                </h3>

                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => (
                    <button
                      type="button"
                      key={oIdx}
                      onClick={() => !quizSubmitted && setQuizAnswers((p) => ({ ...p, [q.id]: oIdx }))}
                      className={cn(
                        "w-full text-right p-3.5 rounded-xl border text-xs font-medium transition-all cursor-pointer",
                        quizSubmitted && oIdx === q.correctIndex
                          ? "bg-emerald-100 border-2 border-emerald-600 text-emerald-950 font-bold"
                          : quizAnswers[q.id] === oIdx
                          ? "bg-emerald-500/15 border-2 border-emerald-500 text-emerald-950 font-bold"
                          : "bg-card border-border text-foreground hover:border-emerald-300"
                      )}
                    >
                      {opt}
                    </button>
                  ))}
                </div>

                {quizSubmitted && (
                  <div className="p-3.5 bg-card border border-border rounded-xl text-xs space-y-1">
                    <span className="font-bold text-emerald-700 block">
                      التثبت والتوضيح المعياري:
                    </span>
                    <p className="text-muted-foreground leading-relaxed font-medium">
                      {q.explanation}
                    </p>
                  </div>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={() => setQuizSubmitted(true)}
              className="w-full py-3.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-black rounded-xl text-xs shadow-md hover:from-emerald-500 hover:to-teal-500 cursor-pointer transition-all"
            >
              تسليم الاختبار وإظهار النتيجة
            </button>
          </div>
        </div>
      )}

      {/* 4. سجل التقييمات */}
      {subTab === "history" && (
        <div className="bg-card rounded-3xl border border-border p-6 space-y-5 shadow-xs">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-border">
            <div className="flex items-center gap-3">
              <div className="p-3 bg-emerald-500/15 text-emerald-800 rounded-2xl border border-emerald-500/30">
                <Award className="h-7 w-7 text-emerald-700" />
              </div>
              <div>
                <h2 className="text-lg sm:text-xl font-black text-foreground">
                  سجل التقييمات ولوحة كفاءات المقابلات التنفيذية
                </h2>
                <p className="text-xs text-muted-foreground font-medium">
                  أرشيف تقارير جلسات المحاكاة التي أجريتها ومحاورها المعيارية
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => window.print()}
              className="px-4 py-2 bg-secondary hover:bg-secondary/80 text-foreground border border-border rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              <span>طباعة السجل</span>
            </button>
          </div>

          {savedSessions.length === 0 ? (
            <div className="p-8 text-center text-muted-foreground text-xs">
              لم يتم تسجيل أي جلسات تقييم بعد. ابدأ جلسة محاكاة وأرسل إجابتك ليتم حفظ التقرير هنا تلقائياً.
            </div>
          ) : (
            <div className="space-y-4">
              {savedSessions.map((sess) => (
                <div
                  key={sess.id}
                  className="bg-secondary/30 rounded-2xl border border-border p-5 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-2 border-b border-border">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-extrabold text-sm text-foreground">{sess.role}</span>
                        <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/15 text-emerald-800 border border-emerald-500/30">
                          {sess.readinessStatus}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground font-medium">
                        المقابل: <span className="text-foreground font-bold">{sess.persona}</span>
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono text-muted-foreground">{sess.date}</span>
                      <span className="px-3 py-1 bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-black rounded-xl text-xs">
                        {sess.score} / 10
                      </span>
                    </div>
                  </div>

                  <p className="text-xs text-foreground leading-relaxed bg-card p-3 rounded-xl border border-border">
                    {sess.summary}
                  </p>

                  <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {sess.coveredStandards.map((std, idx) => (
                        <button
                          type="button"
                          key={idx}
                          onClick={() => jumpToFrameworkItem(std)}
                          className="px-2.5 py-1 bg-emerald-500/15 text-emerald-800 font-mono text-[10px] rounded-lg border border-emerald-500/30 cursor-pointer font-bold"
                        >
                          {std}
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedSessionReport(sess)}
                      className="px-3.5 py-1.5 bg-emerald-500/15 hover:bg-emerald-500/25 text-emerald-950 font-bold rounded-xl border border-emerald-500/30 flex items-center gap-1.5 cursor-pointer"
                    >
                      <FileText className="h-3.5 w-3.5" />
                      <span>عرض التقرير التنفيذي</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* نافذة تفاصيل التقرير */}
      {selectedSessionReport && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-3xl p-6 max-w-2xl w-full text-foreground space-y-4 shadow-2xl" dir="rtl">
            <div className="flex items-center justify-between pb-3 border-b border-border">
              <h3 className="text-lg font-bold">التقرير التقييمي التنفيذي للجلسة</h3>
              <button
                type="button"
                onClick={() => setSelectedSessionReport(null)}
                className="text-muted-foreground hover:text-foreground cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-4 bg-emerald-500/15 border border-emerald-500/30 rounded-2xl flex justify-between items-center text-xs">
              <span className="font-bold">درجة الأداء الإجمالية:</span>
              <span className="text-2xl font-black text-emerald-700">
                {selectedSessionReport.score} / 10
              </span>
            </div>

            <div className="space-y-1 text-xs">
              <p className="text-muted-foreground">
                الوظيفة: <span className="text-foreground font-bold">{selectedSessionReport.role}</span>
              </p>
              <p className="text-muted-foreground">
                المقابل: <span className="text-foreground font-bold">{selectedSessionReport.persona}</span>
              </p>
            </div>

            <div className="bg-secondary/40 p-4 rounded-xl border border-border space-y-1.5 text-xs">
              <span className="font-bold text-emerald-700 block">نقاط القوة التقييمية:</span>
              <ul className="list-disc list-inside space-y-1">
                {selectedSessionReport.strengths.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="bg-amber-500/15 p-4 rounded-xl border border-amber-500/30 space-y-1.5 text-xs">
              <span className="font-bold text-amber-800 block">فرص التحسين وتوصيات التطوير:</span>
              <ul className="list-disc list-inside text-amber-950 space-y-1">
                {selectedSessionReport.improvements.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ul>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2 bg-secondary text-foreground font-bold rounded-xl text-xs border border-border flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="h-4 w-4" />
                <span>طباعة</span>
              </button>
              <button
                type="button"
                onClick={() => setSelectedSessionReport(null)}
                className="px-5 py-2 bg-emerald-700 text-white font-bold rounded-xl text-xs cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* نافذة System Prompt */}
      {showPromptModal && (
        <div className="fixed inset-0 bg-background/80 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-3xl p-6 max-w-3xl w-full max-h-[85vh] flex flex-col shadow-2xl text-foreground" dir="rtl">
            <div className="flex items-center justify-between pb-4 border-b border-border">
              <h3 className="text-lg font-bold">
                برومبت النظام القيادي (CAE Mindset System Prompt)
              </h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard.writeText(SYSTEM_PROMPT_TEXT);
                    setPromptCopied(true);
                    setTimeout(() => setPromptCopied(false), 1800);
                  }}
                  className="px-3 py-1.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs font-bold flex items-center gap-1 cursor-pointer"
                >
                  {promptCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  <span>{promptCopied ? "تم النسخ" : "نسخ البرومبت"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowPromptModal(false)}
                  className="text-muted-foreground hover:text-foreground cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>
            <div className="flex-1 overflow-y-auto p-4 my-4 bg-secondary/40 rounded-2xl border border-border font-mono text-xs whitespace-pre-wrap leading-relaxed">
              {SYSTEM_PROMPT_TEXT}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
