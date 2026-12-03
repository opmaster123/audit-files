import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Bot,
  Send,
  ShieldCheck,
  ShieldAlert,
  FileText,
  FileCheck2,
  ListChecks,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Building2,
  Calendar,
  TrendingUp,
  Scale,
  GitCommit,
  Award,
  FileOutput,
  Landmark,
  Languages,
  Eye,
  UserCheck,
  History,
  Lock,
  ExternalLink,
  ChevronDown,
  Info,
  Check,
  Zap,
  ArrowRight,
  Filter,
  RefreshCw,
  Trash2,
  BrainCircuit,
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  AssistantFunctionKey,
  AccessibleEngagementContext,
  AccessibleDocumentContext,
  AiChatMessage,
  SourceCitation,
  CognitiveStatement,
  AiHumanReviewApproval,
  AiGovernanceComplianceSnapshot
} from "./smart-audit-ai-assistant-types";
import {
  ASSISTANT_FUNCTIONS_LIST,
  AssistantFunctionMeta,
  INITIAL_ENGAGEMENTS_CONTEXTS,
  INITIAL_ACCESSIBLE_DOCUMENTS,
  INITIAL_AI_GOVERNANCE_SNAPSHOT,
  getKnowledgeAssistedResponse
} from "./smart-audit-ai-assistant-mock-engine";

export interface SmartAuditAiAssistantSuiteProps {
  embeddedInWorkbench?: boolean;
  onNavigateTab?: (tabKey: string) => void;
}

export const SmartAuditAiAssistantSuite: React.FC<SmartAuditAiAssistantSuiteProps> = ({
  embeddedInWorkbench = false,
  onNavigateTab
}) => {
  // Bilingual Language State (Arabic / English)
  const [isEnglish, setIsEnglish] = useState<boolean>(false);

  // Active Function / Mode State
  const [activeFunctionKey, setActiveFunctionKey] = useState<AssistantFunctionKey>("EXECUTIVE_REPORTING");
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>("ALL");

  // Context State (Active Engagement & Accessible Documents)
  const [engagements] = useState<AccessibleEngagementContext[]>(INITIAL_ENGAGEMENTS_CONTEXTS);
  const [selectedEngagementId, setSelectedEngagementId] = useState<string>(INITIAL_ENGAGEMENTS_CONTEXTS[0].id);
  const [documents] = useState<AccessibleDocumentContext[]>(INITIAL_ACCESSIBLE_DOCUMENTS);

  // Governance & Compliance State
  const [governanceSnapshot] = useState<AiGovernanceComplianceSnapshot>(INITIAL_AI_GOVERNANCE_SNAPSHOT);
  const [showGovernanceModal, setShowGovernanceModal] = useState<boolean>(false);
  const [showAccessibleDocsModal, setShowAccessibleDocsModal] = useState<boolean>(false);

  // Active Engagement Object
  const currentEngagement = useMemo(() => {
    return engagements.find((e) => e.id === selectedEngagementId) || engagements[0];
  }, [engagements, selectedEngagementId]);

  // Active Function Meta
  const currentFunctionMeta: AssistantFunctionMeta = useMemo(() => {
    return (
      ASSISTANT_FUNCTIONS_LIST.find((f) => f.key === activeFunctionKey) ||
      ASSISTANT_FUNCTIONS_LIST[0]
    );
  }, [activeFunctionKey]);

  // Chat Conversation State
  const [chatMessages, setChatMessages] = useState<AiChatMessage[]>(() => {
    const seed = getKnowledgeAssistedResponse(
      "EXECUTIVE_REPORTING",
      INITIAL_ENGAGEMENTS_CONTEXTS[0],
      "",
      false
    );
    return [seed];
  });

  const [inputQuery, setInputQuery] = useState<string>("");
  const [isProcessing, setIsProcessing] = useState<boolean>(false);

  // Modals for Citation & Human-in-the-Loop Sign-off
  const [selectedCitationForDetail, setSelectedCitationForDetail] = useState<SourceCitation | null>(null);
  const [activeMessageForHumanReview, setActiveMessageForHumanReview] = useState<AiChatMessage | null>(null);

  // Human Review Form State
  const [auditorName, setAuditorName] = useState<string>("عبدالله المنصور (مدقق أول)");
  const [auditorId, setAuditorId] = useState<string>("AUD-SA-2041");
  const [auditorCert, setAuditorCert] = useState<string>("CIA, SOCPA");
  const [reviewNotes, setReviewNotes] = useState<string>(
    "تم التحقق المستقل من الأدلة الواردة ومطابقة الأرقام بسجلات نظام SAP المعتمدة. تمت المصادقة البشرية الكاملة."
  );

  // Handlers
  const handleSelectFunction = (key: AssistantFunctionKey) => {
    setActiveFunctionKey(key);
    const meta = ASSISTANT_FUNCTIONS_LIST.find((f) => f.key === key);
    if (meta) {
      setInputQuery(isEnglish ? meta.suggestedPromptEn : meta.suggestedPromptAr);
    }
  };

  const handleSendMessage = (customPrompt?: string) => {
    const queryToSend = customPrompt || inputQuery;
    if (!queryToSend.trim()) return;

    const userMessage: AiChatMessage = {
      id: `USER-${Date.now()}`,
      sender: "USER",
      timestamp: new Date().toISOString().replace("T", " ").slice(0, 16),
      functionKey: activeFunctionKey,
      textAr: queryToSend,
      textEn: queryToSend,
    };

    setChatMessages((prev) => [...prev, userMessage]);
    setInputQuery("");
    setIsProcessing(true);

    setTimeout(() => {
      const aiResponse = getKnowledgeAssistedResponse(
        activeFunctionKey,
        currentEngagement,
        queryToSend,
        isEnglish
      );
      setChatMessages((prev) => [...prev, aiResponse]);
      setIsProcessing(false);
    }, 700);
  };

  const handleConfirmHumanReview = () => {
    if (!activeMessageForHumanReview) return;

    setChatMessages((prev) =>
      prev.map((msg) => {
        if (msg.id === activeMessageForHumanReview.id) {
          const approval: AiHumanReviewApproval = {
            isApprovedByHuman: true,
            reviewedByAuditorName: auditorName,
            auditorEmployeeId: auditorId,
            auditorProfessionalCert: auditorCert,
            reviewTimestamp: new Date().toISOString().replace("T", " ").slice(0, 16),
            reviewNotes,
            status: "HUMAN_APPROVED",
          };
          return { ...msg, humanReview: approval };
        }
        return msg;
      })
    );

    setActiveMessageForHumanReview(null);
  };

  // Filtered function list
  const filteredFunctions = useMemo(() => {
    return ASSISTANT_FUNCTIONS_LIST.filter((f) => {
      if (activeCategoryFilter === "ALL") return true;
      return f.category === activeCategoryFilter;
    });
  }, [activeCategoryFilter]);

  return (
    <div className="space-y-6 animate-in fade-in duration-300 pb-16 font-sans">
      {/* ========================================================================= */}
      {/* 1. EXECUTIVE HEADER & BILINGUAL CONTROLS                                   */}
      {/* ========================================================================= */}
      {/* ========================================================================= */}
      {/* 1. EXECUTIVE HEADER & BILINGUAL CONTROLS                                   */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-r from-primary/15 via-primary/5 to-secondary/40 border border-primary/20 rounded-3xl p-6 sm:p-7 shadow-xs relative overflow-hidden">
        {!embeddedInWorkbench && (
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div className="space-y-3">
              <div className="flex items-center gap-2.5 flex-wrap">
                <span className="px-3.5 py-1 rounded-full text-xs font-black bg-primary text-primary-foreground shadow-xs flex items-center gap-2">
                  <Bot className="h-4 w-4" />
                  {isEnglish ? "Smart Internal Audit Assistant" : "المساعد الذكي للمراجع الداخلي"}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-secondary text-foreground border border-border">
                  {isEnglish ? "16 Specialized Roles • GIAS 2024" : "16 دوراً تخصصياً • متوافق مع معايير 2024"}
                </span>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-success/15 text-success border border-success/30 flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {isEnglish ? "Human-in-the-Loop Enforced" : "اشتراط الاعتماد البشري الإلزامي"}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
                {isEnglish
                  ? "Autonomous Audit Intelligence & Cognitive Fieldwork Copilot"
                  : "الذكاء الاصطناعي الرقابي والمساعد الميداني المعرفي للمراجع"}
              </h1>

              <p className="text-xs sm:text-sm text-muted-foreground max-w-4xl leading-relaxed font-medium">
                {isEnglish
                  ? "An enterprise AI assistant working strictly within active engagement context and authorized RBAC documents. Features tripartite cognitive tagging (Facts vs Hypotheses vs Advice), source provenance, and strict compliance with all 11 AI governance mandates."
                  : "مساعد ذكي مؤسسي يعمل بصرامة داخل سياق المهمة والمستندات المصرح بها حصراً، مع التمييز الثلاثي بين الحقائق المثبتة والافتراضات والاقتراحات، وتوثيق مصادر الأدلة بشفافية، ومنع أي اتهام أو قرار آلي منفرد دون مراجعة بشرية."}
              </p>
            </div>

            <div className="flex flex-wrap lg:flex-col gap-2 shrink-0">
              {/* Bilingual Toggle Button */}
              <button
                onClick={() => setIsEnglish(!isEnglish)}
                className="px-4 py-2.5 rounded-2xl bg-secondary hover:bg-secondary/80 text-foreground border border-border text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-xs"
              >
                <Languages className="h-4 w-4 text-primary" />
                <span>{isEnglish ? "العربية (Arabic)" : "English (الإنجليزية)"}</span>
              </button>

              {/* AI Governance Policy Button */}
              <button
                onClick={() => setShowGovernanceModal(true)}
                className="px-4 py-2.5 rounded-2xl bg-primary text-primary-foreground text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-xs hover:bg-primary/90"
              >
                <ShieldCheck className="h-4 w-4" />
                <span>{isEnglish ? "11 AI Governance Rules" : "القواعد الإلزامية للذكاء (11)"}</span>
              </button>
            </div>
          </div>
        )}

        {/* ========================================================================= */}
        {/* CONTEXT-AWARE ENGAGEMENT & SECURITY CLEARANCE BAR                         */}
        {/* ========================================================================= */}
        <div className={cn("flex flex-col md:flex-row items-start md:items-center justify-between gap-4", !embeddedInWorkbench ? "mt-6 pt-6 border-t border-border/70" : "")}>
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-xs text-muted-foreground font-bold">
              {isEnglish ? "Active Audit Context:" : "سياق المهمة الرقابية النشطة:"}
            </span>
            <select
              value={selectedEngagementId}
              onChange={(e) => setSelectedEngagementId(e.target.value)}
              className="p-2 rounded-xl bg-card border border-border text-xs font-bold text-foreground focus:ring-2 focus:ring-primary/20"
            >
              {engagements.map((eng) => (
                <option key={eng.id} value={eng.id}>
                  {isEnglish ? eng.titleEn : eng.titleAr} ({eng.code})
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {embeddedInWorkbench && (
              <>
                <button
                  onClick={() => setIsEnglish(!isEnglish)}
                  className="px-3 py-1.5 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground border border-border text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs"
                >
                  <Languages className="h-3.5 w-3.5 text-primary" />
                  <span>{isEnglish ? "العربية" : "English"}</span>
                </button>
                <button
                  onClick={() => setShowGovernanceModal(true)}
                  className="px-3 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold transition-all flex items-center gap-1.5 shadow-xs hover:bg-primary/90"
                >
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>{isEnglish ? "11 Governance Rules" : "حوكمة الذكاء (11)"}</span>
                </button>
              </>
            )}
            <span className="text-[11px] px-2.5 py-1 rounded-xl bg-secondary text-foreground font-medium flex items-center gap-1 border border-border">
              <UserCheck className="h-3.5 w-3.5 text-primary" />
              <span>{currentEngagement.auditorRole}</span>
            </span>
            <span className="text-[11px] px-2.5 py-1 rounded-xl bg-warning/15 text-warning font-bold flex items-center gap-1 border border-warning/30">
              <Lock className="h-3.5 w-3.5" />
              <span>{currentEngagement.clearanceLevel}</span>
            </span>
            <button
              onClick={() => setShowAccessibleDocsModal(true)}
              className="text-[11px] px-2.5 py-1 rounded-xl bg-secondary hover:bg-secondary/80 text-primary font-bold flex items-center gap-1 border border-border"
            >
              <FileText className="h-3.5 w-3.5" />
              <span>
                {currentEngagement.authorizedDocumentIds.length}{" "}
                {isEnglish ? "Authorized Docs" : "وثائق مصرح بها"}
              </span>
            </button>
          </div>
        </div>

        {/* If embedded, show quick cross-links to Workbench sister modules */}
        {embeddedInWorkbench && onNavigateTab && (
          <div className="mt-4 pt-3 border-t border-border/50 flex items-center justify-between gap-2 flex-wrap">
            <span className="text-xs text-muted-foreground font-medium flex items-center gap-1.5">
              <Zap className="h-3.5 w-3.5 text-amber-500" />
              أدوات المنظومة المترابطة:
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                onClick={() => onNavigateTab("multi_agent")}
                className="px-2.5 py-1 rounded-lg text-xs font-bold bg-primary/10 text-primary hover:bg-primary/20 transition-colors flex items-center gap-1"
              >
                <BrainCircuit className="h-3 w-3" />
                قمرة الوكلاء الخمسة
              </button>
              <button
                onClick={() => onNavigateTab("saudi_nlp")}
                className="px-2.5 py-1 rounded-lg text-xs font-bold bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 hover:bg-emerald-500/20 transition-colors flex items-center gap-1"
              >
                <Scale className="h-3 w-3" />
                الأنظمة السعودية (Saudi NLP)
              </button>
              <button
                onClick={() => onNavigateTab("ml_fraud")}
                className="px-2.5 py-1 rounded-lg text-xs font-bold bg-destructive/10 text-destructive hover:bg-destructive/20 transition-colors flex items-center gap-1"
              >
                <ShieldAlert className="h-3 w-3" />
                كشف الاحتيال وقانون بنفورد
              </button>
              <button
                onClick={() => onNavigateTab("risk_velocity")}
                className="px-2.5 py-1 rounded-lg text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-400 hover:bg-amber-500/20 transition-colors flex items-center gap-1"
              >
                <Activity className="h-3 w-3" />
                سرعة الخطر وصياغة 5C
              </button>
            </div>
          </div>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 2. 16 SPECIALIZED AI ASSISTANT FUNCTION SELECTORS                         */}
      {/* ========================================================================= */}
      <div className="bg-card rounded-3xl border border-border p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-3">
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-bold text-foreground">
              {isEnglish ? "Select Specialized Audit Function (16 Roles):" : "اختر الدور التخصصي للمساعد الذكي (16 وظيفة):"}
            </h3>
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
            {[
              { key: "ALL", labelAr: "كافة الوظائف (16)", labelEn: "All Roles (16)" },
              { key: "PLANNING_SETUP", labelAr: "التأسيس والتخطيط (4)", labelEn: "Setup & Plan (4)" },
              { key: "EXECUTION_ANALYTICS", labelAr: "التنفيذ والتحليلات (5)", labelEn: "Fieldwork & Data (5)" },
              { key: "REPORTING_GOVERNANCE", labelAr: "التقارير والحوكمة (7)", labelEn: "Reporting & Governance (7)" },
            ].map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategoryFilter(cat.key)}
                className={cn(
                  "px-3 py-1 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                  activeCategoryFilter === cat.key
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {isEnglish ? cat.labelEn : cat.labelAr}
              </button>
            ))}
          </div>
        </div>

        {/* Function Cards Horizontal Scroll / Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2">
          {filteredFunctions.map((fn) => {
            const isSelected = activeFunctionKey === fn.key;
            return (
              <button
                key={fn.key}
                onClick={() => handleSelectFunction(fn.key)}
                className={cn(
                  "p-3 rounded-2xl border text-start transition-all flex flex-col justify-between gap-2 h-28 group",
                  isSelected
                    ? "border-primary bg-primary/10 shadow-xs ring-1 ring-primary/30"
                    : "border-border bg-secondary/30 hover:bg-secondary/60 hover:border-primary/30"
                )}
              >
                <div className="flex items-center justify-between w-full">
                  <span className={cn(
                    "p-1.5 rounded-xl transition-colors",
                    isSelected ? "bg-primary text-primary-foreground" : "bg-card text-muted-foreground group-hover:text-primary"
                  )}>
                    <Bot className="h-3.5 w-3.5" />
                  </span>
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                  )}
                </div>

                <div>
                  <h4 className="text-[11px] font-bold text-foreground line-clamp-2 leading-tight">
                    {isEnglish ? fn.titleEn : fn.titleAr}
                  </h4>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Function Description & Prompt Starter Banner */}
        <div className="p-3.5 rounded-2xl bg-secondary/40 border border-border/80 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="space-y-0.5">
            <span className="text-[10px] font-bold text-primary block">
              {isEnglish ? "Active Specialized Mode:" : "الوضع التخصصي المفعل حالياً:"}
            </span>
            <p className="text-foreground font-bold">
              {isEnglish ? currentFunctionMeta.titleEn : currentFunctionMeta.titleAr}
            </p>
            <p className="text-muted-foreground text-[11px]">
              {isEnglish ? currentFunctionMeta.descriptionEn : currentFunctionMeta.descriptionAr}
            </p>
          </div>

          <button
            onClick={() => handleSendMessage(isEnglish ? currentFunctionMeta.suggestedPromptEn : currentFunctionMeta.suggestedPromptAr)}
            className="px-3.5 py-2 rounded-xl bg-card hover:bg-secondary text-primary font-bold transition-all border border-border shrink-0 flex items-center gap-1.5 text-xs shadow-xs"
          >
            <span>{isEnglish ? "Load Suggested Prompt" : "تحميل السؤال الاسترشادي"}</span>
          </button>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 3. COGNITIVE CHAT CONVERSATION & ANALYSIS CANVAS                           */}
      {/* ========================================================================= */}
      <div className="bg-card rounded-3xl border border-border shadow-xs overflow-hidden flex flex-col min-h-[500px]">
        {/* Messages Stream */}
        <div className="p-5 sm:p-6 space-y-6 flex-1 overflow-y-auto max-h-[650px] custom-scrollbar">
          {chatMessages.map((msg) => {
            const isAi = msg.sender === "AI_ASSISTANT";

            if (!isAi) {
              return (
                <div key={msg.id} className="flex justify-end animate-in fade-in">
                  <div className="max-w-2xl bg-primary text-primary-foreground p-4 rounded-3xl rounded-tr-xs space-y-1 shadow-xs">
                    <div className="flex items-center justify-between gap-4 text-[10px] opacity-80">
                      <span className="font-bold">{isEnglish ? "Internal Auditor" : "المراجع الداخلي"}</span>
                      <span className="font-mono">{msg.timestamp}</span>
                    </div>
                    <p className="text-xs leading-relaxed font-medium">
                      {isEnglish ? msg.textEn : msg.textAr}
                    </p>
                  </div>
                </div>
              );
            }

            // AI Assistant Response Bubble with Deep Cognitive Governance
            const isHumanApproved = msg.humanReview?.isApprovedByHuman;

            return (
              <div key={msg.id} className="flex justify-start animate-in fade-in">
                <div className="max-w-3xl w-full bg-secondary/30 border border-border p-5 sm:p-6 rounded-3xl rounded-tl-xs space-y-4 shadow-xs">
                  {/* AI Response Header & Review Status Badge */}
                  <div className="flex items-center justify-between gap-3 border-b border-border/80 pb-3 flex-wrap">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-xl bg-primary text-primary-foreground">
                        <Bot className="h-4 w-4" />
                      </span>
                      <div>
                        <span className="text-xs font-bold text-foreground block">
                          {isEnglish ? "AI Audit Assistant (Governance Protected)" : "المساعد الذكي للمراجعة (محمي رقابياً)"}
                        </span>
                        <span className="text-[10px] text-muted-foreground font-mono">{msg.timestamp}</span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      {isHumanApproved ? (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-success/15 text-success border border-success/30 flex items-center gap-1.5">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>{isEnglish ? "Human Approved" : "معتمد ومصادق عليه بشرياً"}</span>
                        </span>
                      ) : (
                        <span className="px-3 py-1 rounded-full text-xs font-bold bg-warning/15 text-warning border border-warning/30 flex items-center gap-1.5">
                          <Clock className="h-3.5 w-3.5" />
                          <span>{isEnglish ? "AI Draft (Pending Human Review)" : "مسودة ذكاء اصطناعي (بانتظار الاعتماد)"}</span>
                        </span>
                      )}

                      {!isHumanApproved && (
                        <button
                          onClick={() => setActiveMessageForHumanReview(msg)}
                          className="px-3 py-1 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-all flex items-center gap-1 shadow-xs"
                        >
                          <UserCheck className="h-3.5 w-3.5" />
                          <span>{isEnglish ? "Review & Sign-off" : "اعتماد ومراجعة بشرية"}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {/* Main Response Text */}
                  <div className="text-xs text-foreground leading-relaxed whitespace-pre-line font-medium">
                    {isEnglish ? msg.textEn : msg.textAr}
                  </div>

                  {/* Visual Payload Card (if any) */}
                  {msg.dataVisualizationType === "5CS_FINDING" && msg.visualizationPayload && (
                    <div className="p-4 rounded-2xl bg-card border border-border space-y-2 text-xs">
                      <span className="font-bold text-primary flex items-center gap-1.5">
                        <FileOutput className="h-4 w-4" />
                        {isEnglish ? "5Cs Finding Matrix Extraction:" : "مصفوفة تفريغ الملاحظة الرقابية (5Cs):"}
                      </span>
                      <div className="grid grid-cols-1 gap-2 pt-1">
                        <div className="p-2 rounded-lg bg-secondary/50">
                          <strong className="text-foreground">Condition: </strong>
                          <span className="text-muted-foreground">{String((msg.visualizationPayload as any).condition)}</span>
                        </div>
                        <div className="p-2 rounded-lg bg-secondary/50">
                          <strong className="text-foreground">Criteria: </strong>
                          <span className="text-muted-foreground">{String((msg.visualizationPayload as any).criteria)}</span>
                        </div>
                        <div className="p-2 rounded-lg bg-secondary/50">
                          <strong className="text-foreground">Cause: </strong>
                          <span className="text-muted-foreground">{String((msg.visualizationPayload as any).cause)}</span>
                        </div>
                        <div className="p-2 rounded-lg bg-secondary/50">
                          <strong className="text-foreground">Consequence: </strong>
                          <span className="text-muted-foreground">{String((msg.visualizationPayload as any).consequence)}</span>
                        </div>
                        <div className="p-2 rounded-lg bg-secondary/50">
                          <strong className="text-foreground">Corrective Action: </strong>
                          <span className="text-muted-foreground">{String((msg.visualizationPayload as any).correctiveAction)}</span>
                        </div>
                      </div>
                    </div>
                  )}

                  {msg.dataVisualizationType === "ROOT_CAUSE_TREE" && msg.visualizationPayload && (
                    <div className="p-4 rounded-2xl bg-card border border-border space-y-2 text-xs">
                      <span className="font-bold text-primary flex items-center gap-1.5">
                        <GitCommit className="h-4 w-4" />
                        {isEnglish ? "5-Whys Root Cause Decomposition:" : "تفكيك الأسباب الجذرية (5-Whys):"}
                      </span>
                      <div className="space-y-1.5 pt-1">
                        {((msg.visualizationPayload as any).whySteps as string[]).map((step, idx) => (
                          <div key={idx} className="p-2 rounded-lg bg-secondary/40 flex items-start gap-2">
                            <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px] shrink-0">
                              {idx + 1}
                            </span>
                            <span className="text-foreground font-medium">{step}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ========================================================================= */}
                  {/* COGNITIVE TRIPARTITE STATEMENTS BREAKDOWN (MANDATORY RULE 3)               */}
                  {/* ========================================================================= */}
                  {msg.cognitiveStatements && msg.cognitiveStatements.length > 0 && (
                    <div className="p-4 rounded-2xl bg-card border border-border space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                          {isEnglish
                            ? "Cognitive Tagging (Facts vs Hypotheses vs Advice):"
                            : "التمييز المعرفي الإلزامي (حقائق مثبتة • افتراضات • اقتراحات):"}
                        </span>
                        <span className="text-[10px] text-muted-foreground">
                          {isEnglish ? "Rule 3 Enforced" : "القاعدة الرقابية الثالثة"}
                        </span>
                      </div>

                      <div className="space-y-2">
                        {msg.cognitiveStatements.map((stmt) => (
                          <div
                            key={stmt.id}
                            className="p-3 rounded-xl bg-secondary/40 border border-border/70 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs"
                          >
                            <div className="space-y-1 flex-1">
                              <div className="flex items-center gap-2">
                                {stmt.tagType === "RECORDED_FACT" && (
                                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-primary/15 text-primary border border-primary/30">
                                    {isEnglish ? "RECORDED FACT" : "حقيقة مثبتة بالوثائق"}
                                  </span>
                                )}
                                {stmt.tagType === "ANALYTICAL_HYPOTHESIS" && (
                                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-warning/15 text-warning border border-warning/30">
                                    {isEnglish ? "ANALYTICAL HYPOTHESIS" : "افتراض تحليلي مبني على مؤشرات"}
                                  </span>
                                )}
                                {stmt.tagType === "PROFESSIONAL_ADVICE" && (
                                  <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-success/15 text-success border border-success/30">
                                    {isEnglish ? "PROFESSIONAL ADVICE" : "اقتراح مهني استرشادي"}
                                  </span>
                                )}

                                <span className="text-[10px] font-mono text-muted-foreground">
                                  {isEnglish ? "Confidence:" : "الثقة:"} {stmt.confidenceScore}%
                                </span>
                              </div>

                              <p className="text-foreground font-medium">
                                {isEnglish ? stmt.statementEn : stmt.statementAr}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ========================================================================= */}
                  {/* SOURCE PROVENANCE & CITATIONS LIST (MANDATORY RULE 2)                      */}
                  {/* ========================================================================= */}
                  {msg.citations && msg.citations.length > 0 && (
                    <div className="p-3.5 rounded-2xl bg-secondary/50 border border-border/80 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                          <FileText className="h-4 w-4 text-primary" />
                          {isEnglish ? "Source Document Citations (Audit Provenance):" : "مصادر الأدلة والوثائق المستند إليها:"}
                        </span>
                        <span className="text-[10px] text-muted-foreground font-mono">
                          SHA-256 Verified
                        </span>
                      </div>

                      <div className="flex flex-wrap gap-2">
                        {msg.citations.map((cit) => (
                          <button
                            key={cit.id}
                            onClick={() => setSelectedCitationForDetail(cit)}
                            className="px-3 py-1.5 rounded-xl bg-card hover:bg-secondary border border-border text-xs font-bold text-foreground transition-all flex items-center gap-1.5 shadow-xs"
                          >
                            <span className="font-mono text-[10px] text-primary">{cit.documentRefCode}</span>
                            <span>•</span>
                            <span className="text-[11px] truncate max-w-[200px]">{cit.pageOrClause}</span>
                            <Eye className="h-3 w-3 text-muted-foreground" />
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* ========================================================================= */}
                  {/* MANDATORY LEGAL & PROFESSIONAL SAFEGUARD BANNER (RULE 11)                 */}
                  {/* ========================================================================= */}
                  <div className="p-3 rounded-2xl bg-background/80 border border-border text-[11px] text-muted-foreground flex items-start gap-2.5 leading-relaxed">
                    <ShieldAlert className="h-4 w-4 text-warning shrink-0 mt-0.5" />
                    <p>
                      <strong className="text-foreground">
                        {isEnglish ? "Mandatory AI Safeguard: " : "تحذير رقابي حاسم: "}
                      </strong>
                      {isEnglish ? msg.safetyDisclaimerEn : msg.safetyDisclaimerAr}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}

          {isProcessing && (
            <div className="flex justify-start animate-in fade-in">
              <div className="bg-secondary/40 border border-border p-4 rounded-3xl flex items-center gap-3">
                <RefreshCw className="h-4 w-4 text-primary animate-spin" />
                <span className="text-xs font-bold text-foreground">
                  {isEnglish
                    ? "Executing cognitive retrieval across authorized audit documents..."
                    : "جارٍ استدعاء وتحليل الوثائق المصرح بها وفق القواعد الرقابية..."}
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Query Input Box */}
        <div className="p-4 border-t border-border bg-card space-y-3">
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder={
                isEnglish
                  ? "Ask the AI Assistant within this engagement context (or click suggested prompts above)..."
                  : "اسأل المساعد الذكي داخل سياق المهمة والمستندات المصرح بها (أو اختر من الوظائف الـ 16 أعلاه)..."
              }
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              className="flex-1 p-3.5 rounded-2xl bg-secondary/40 border border-border text-xs font-medium text-foreground focus:ring-2 focus:ring-primary/20 focus:outline-none"
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={isProcessing || !inputQuery.trim()}
              className="px-5 py-3.5 rounded-2xl bg-primary text-primary-foreground text-xs font-bold transition-all hover:bg-primary/90 disabled:opacity-50 flex items-center gap-2 shadow-xs shrink-0"
            >
              <Send className="h-4 w-4" />
              <span>{isEnglish ? "Send" : "إرسال"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MODAL 1: MANDATORY 11 AI GOVERNANCE RULES AUDIT PANEL                     */}
      {/* ========================================================================= */}
      {showGovernanceModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card border border-border rounded-3xl max-w-2xl w-full p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-primary/15 text-primary flex items-center gap-1.5 w-fit mb-1.5">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  {isEnglish ? "Mandatory AI Governance Architecture" : "معمارية القواعد الإلزامية للذكاء الاصطناعي"}
                </span>
                <h3 className="text-lg font-bold text-foreground">
                  {isEnglish ? "All 11 Strict AI Operational Rules" : "الالتزام التام بالقواعد الرقابية الـ 11 الحاكمة"}
                </h3>
              </div>

              <button
                onClick={() => setShowGovernanceModal(false)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold p-2 rounded-xl hover:bg-secondary"
              >
                ✕
              </button>
            </div>

            <div className="space-y-2.5 text-xs">
              {[
                {
                  id: 1,
                  titleAr: "1. استخدام البيانات المصرح بها فقط (RBAC Boundary)",
                  titleEn: "1. Role-Based Access Control Only",
                  descAr: "يعمل المساعد فقط داخل نطاق المستندات المصرح بها للمراجع بناءً على مصفوفة الصلاحيات.",
                  descEn: "AI queries are confined strictly to documents authorized for the active user role.",
                },
                {
                  id: 2,
                  titleAr: "2. إظهار مصدر كل معلومة مستمدة من مستند (Strict Citation)",
                  titleEn: "2. Source Provenance & Document Citations",
                  descAr: "توثيق كل بيان حقيقي باسم الوثيقة، رقم المادة/الصفحة، وبصمة التجزئة SHA-256.",
                  descEn: "Every factual finding includes exact document title, clause/page, and SHA-256 hash.",
                },
                {
                  id: 3,
                  titleAr: "3. التمييز بين الحقيقة والافتراض والاقتراح (Cognitive Tagging)",
                  titleEn: "3. Facts vs Hypotheses vs Recommendations",
                  descAr: "تصنيف المخرجات بوضوح: حقيقة مسجلة، افتراض تحليلي، واقتراح مهني.",
                  descEn: "Clear tripartite tagging separating recorded evidence, analytical assumptions, and advice.",
                },
                {
                  id: 4,
                  titleAr: "4. عدم اختلاق المعايير أو النصوص أو الأدلة (Anti-Hallucination)",
                  titleEn: "4. Anti-Hallucination Guardrails",
                  descAr: "حظر توليد أي نص معيار غير موجود في إطار GIAS 2024 أو لوائح المملكة المعتمدة.",
                  descEn: "Strict validation blocking any fabricated standard or unverified regulatory decree.",
                },
                {
                  id: 5,
                  titleAr: "5. عدم اعتماد النتائج أو التقارير بشكل مستقل (No Autonomous Approval)",
                  titleEn: "5. No Autonomous Independent Sign-off",
                  descAr: "لا يملك الذكاء الاصطناعي أي سلطة لاعتماد التقارير أو إغلاق الملاحظات ذاتياً.",
                  descEn: "The AI is legally and operationally restricted from self-approving any audit report.",
                },
                {
                  id: 6,
                  titleAr: "6. اشتراط مراجعة بشرية للمخرجات المهنية الجوهرية (Human-in-the-Loop)",
                  titleEn: "6. Mandatory Human-in-the-Loop Sign-off",
                  descAr: "إلزامية توقيع واعتماد مدقق معتمد (CIA / SOCPA) قبل تحويل أي مسودة إلى وثيقة رسمية.",
                  descEn: "Requires certified human auditor review and credential sign-off on all substantive outputs.",
                },
                {
                  id: 7,
                  titleAr: "7. توثيق التعديلات والموافقات (Full Audit Trail)",
                  titleEn: "7. Full Audit Trail & Edit Logging",
                  descAr: "تسجيل كل استعلام، وتعديل بشري، وتاريخ مصادقة في سجل تدقيق مشفر غير قابل للتلاعب.",
                  descEn: "Every prompt, modification, and sign-off is preserved in an immutable audit trail.",
                },
                {
                  id: 8,
                  titleAr: "8. عدم تدريب نماذج خارجية على بيانات العملاء (Zero Training Policy)",
                  titleEn: "8. Zero Client Data Training Policy",
                  descAr: "ضمان عدم استخدام أي بيانات أو أوراق عمل لتدريب نماذج ذكاء اصطناعي خارجية دون ترخيص.",
                  descEn: "Client data is strictly excluded from public or third-party model training pools.",
                },
                {
                  id: 9,
                  titleAr: "9. عدم إرسال بيانات سرية إلى خدمات خارجية غير معتمدة (Secure Boundary)",
                  titleEn: "9. Secure Internal Gateway Only",
                  descAr: "تنفيذ المعالجة عبر بوابة محلية معتمدة مع تنقية وإخفاء البيانات الحساسة (PII Masking).",
                  descEn: "All queries traverse an encrypted local gateway with automated PII anonymization.",
                },
                {
                  id: 10,
                  titleAr: "10. احترام سياسات الاحتفاظ بالبيانات وحذفها (Retention Compliance)",
                  titleEn: "10. Data Retention & Deletion Compliance",
                  descAr: "الالتزام بمدد الحفظ النظامية (10 سنوات للوثائق الرقابية) وتطهير الجلسات المؤقتة.",
                  descEn: "Adheres to statutory retention schedules and provides one-click session purging.",
                },
                {
                  id: 11,
                  titleAr: "11. حظر القرارات التأديبية أو اتهامات الاحتيال الآلية (Prohibition of Accusations)",
                  titleEn: "11. Prohibition of Autonomous Fraud Accusations",
                  descAr: "منع توجيه اتهامات بالاحتيال أو قرارات إدارية استناداً إلى نتائج استدلال آلي منفرد دون تحقيق جنائي مستقل.",
                  descEn: "Prohibits disciplinary decrees or fraud indictments based solely on automated inference.",
                },
              ].map((rule) => (
                <div key={rule.id} className="p-3 rounded-xl bg-secondary/40 border border-border flex items-start gap-2.5">
                  <CheckCircle2 className="h-4 w-4 text-success shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <strong className="text-foreground block">{isEnglish ? rule.titleEn : rule.titleAr}</strong>
                    <p className="text-muted-foreground text-[11px] leading-relaxed">
                      {isEnglish ? rule.descEn : rule.descAr}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-border flex justify-end">
              <button
                onClick={() => setShowGovernanceModal(false)}
                className="px-4 py-2 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-all shadow-xs"
              >
                {isEnglish ? "Acknowledge & Close" : "تأكيد الاطلاع والإغلاق"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: ACCESSIBLE VS RESTRICTED CONTEXT DOCUMENTS (RULE 1 DEMO)         */}
      {/* ========================================================================= */}
      {showAccessibleDocsModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card border border-border rounded-3xl max-w-2xl w-full p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-secondary text-foreground flex items-center gap-1.5 w-fit mb-1.5 border border-border">
                  <Lock className="h-3.5 w-3.5 text-primary" />
                  {isEnglish ? "Role-Based Access Control (RBAC)" : "حدود الصلاحيات والوصول للمستندات"}
                </span>
                <h3 className="text-lg font-bold text-foreground">
                  {isEnglish ? "Authorized vs Restricted Documents Boundary" : "الوثائق المصرح بها والمقيدة رقابياً"}
                </h3>
              </div>

              <button
                onClick={() => setShowAccessibleDocsModal(false)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold p-2 rounded-xl hover:bg-secondary"
              >
                ✕
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <p className="text-muted-foreground leading-relaxed">
                {isEnglish
                  ? "Rule 1 guarantees that the AI assistant only processes documents authorized for your specific engagement clearance level."
                  : "تضمن القاعدة الرقابية الأولى ألا يقوم المساعد الذكي باستدعاء أو قراءة أي وثيقة خارج نطاق المهمة النشطة وصلاحيات حسابك."}
              </p>

              <div className="space-y-2">
                {documents.map((doc) => (
                  <div
                    key={doc.id}
                    className={cn(
                      "p-3 rounded-xl border flex items-center justify-between gap-3",
                      doc.isAccessible
                        ? "bg-secondary/40 border-border"
                        : "bg-destructive/5 border-destructive/20 opacity-80"
                    )}
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-primary text-[10px]">{doc.code}</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-card text-foreground">{doc.version}</span>
                        {doc.isAccessible ? (
                          <span className="text-[10px] font-bold text-success flex items-center gap-1">
                            <CheckCircle2 className="h-3 w-3" />
                            {isEnglish ? "Accessible" : "مصرح بالوصول"}
                          </span>
                        ) : (
                          <span className="text-[10px] font-bold text-destructive flex items-center gap-1">
                            <Lock className="h-3 w-3" />
                            {isEnglish ? "Restricted" : "محظور الوصول"}
                          </span>
                        )}
                      </div>
                      <h4 className="font-bold text-foreground text-xs mt-1">{isEnglish ? doc.titleEn : doc.titleAr}</h4>
                      {doc.restrictionReason && (
                        <p className="text-[11px] text-destructive mt-0.5">{doc.restrictionReason}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-border flex justify-end">
              <button
                onClick={() => setShowAccessibleDocsModal(false)}
                className="px-4 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground text-xs font-bold border border-border"
              >
                {isEnglish ? "Close" : "إغلاق"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: CITATION DEEP PROVENANCE EXPLORER (RULE 2)                       */}
      {/* ========================================================================= */}
      {selectedCitationForDetail && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card border border-border rounded-3xl max-w-2xl w-full p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-primary/15 text-primary flex items-center gap-1.5 w-fit mb-1.5">
                  <FileText className="h-3.5 w-3.5" />
                  {isEnglish ? "Audit Evidence Source Provenance" : "بيانات توثيق مصدر الدليل الرقابي"}
                </span>
                <h3 className="text-lg font-bold text-foreground">
                  {isEnglish ? selectedCitationForDetail.documentTitleEn : selectedCitationForDetail.documentTitleAr}
                </h3>
                <p className="text-xs text-muted-foreground font-mono">
                  {selectedCitationForDetail.documentRefCode} • {selectedCitationForDetail.pageOrClause}
                </p>
              </div>

              <button
                onClick={() => setSelectedCitationForDetail(null)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold p-2 rounded-xl hover:bg-secondary"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-secondary/40 border border-border space-y-1">
                <span className="font-bold text-foreground block">
                  {isEnglish ? "Exact Quoted Excerpt:" : "النص المقتبس حرفياً من الوثيقة المعتمدة:"}
                </span>
                <p className="text-foreground leading-relaxed font-mono text-[11px] bg-card p-3 rounded-xl border border-border">
                  {isEnglish ? selectedCitationForDetail.excerptTextEn : selectedCitationForDetail.excerptTextAr}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border space-y-1">
                <span className="font-bold text-foreground block">
                  {isEnglish ? "Cryptographic Integrity Hash (SHA-256):" : "بصمة التجزئة الرقمية لسلامة الوثيقة (SHA-256):"}
                </span>
                <p className="font-mono text-[10px] text-primary break-all bg-card p-2 rounded-lg border border-border">
                  {selectedCitationForDetail.sha256VerificationHash}
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex justify-end">
              <button
                onClick={() => setSelectedCitationForDetail(null)}
                className="px-4 py-2 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground text-xs font-bold border border-border"
              >
                {isEnglish ? "Close" : "إغلاق"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 4: MANDATORY HUMAN-IN-THE-LOOP AUDITOR SIGN-OFF (RULE 6)            */}
      {/* ========================================================================= */}
      {activeMessageForHumanReview && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card border border-border rounded-3xl max-w-2xl w-full p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-success/15 text-success flex items-center gap-1.5 w-fit mb-1.5 border border-success/30">
                  <UserCheck className="h-3.5 w-3.5" />
                  {isEnglish ? "Human-in-the-Loop Auditor Sign-off" : "المصادقة والاعتماد البشري الإلزامي للمخرج"}
                </span>
                <h3 className="text-lg font-bold text-foreground">
                  {isEnglish ? "Verify & Approve AI Generated Output" : "مراجعة وتعديل واعتماد مسودة الذكاء الاصطناعي"}
                </h3>
              </div>

              <button
                onClick={() => setActiveMessageForHumanReview(null)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold p-2 rounded-xl hover:bg-secondary"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <p className="text-muted-foreground leading-relaxed">
                {isEnglish
                  ? "Rule 6 strictly forbids autonomous approval. As a certified auditor, you must review the AI draft, adjust as necessary, and record your professional credentials."
                  : "تطبيقاً للقاعدة السادسة، لا يجوز اعتماد أي مخرج رقابي جوهري آلياً. يرجى مراجعة وتعديل النص وتسجيل بيانات ترخيصك المهني لاعتماد الوثيقة."}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label className="font-bold text-foreground block">
                    {isEnglish ? "Auditor Name:" : "اسم المدقق المعتمد:"}
                  </label>
                  <input
                    type="text"
                    value={auditorName}
                    onChange={(e) => setAuditorName(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-background border border-border font-bold text-foreground text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-foreground block">
                    {isEnglish ? "Employee / License ID:" : "رقم الموظف / الترخيص:"}
                  </label>
                  <input
                    type="text"
                    value={auditorId}
                    onChange={(e) => setAuditorId(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-background border border-border font-mono text-foreground text-xs"
                  />
                </div>

                <div className="space-y-1">
                  <label className="font-bold text-foreground block">
                    {isEnglish ? "Professional Certs:" : "الشهادات المهنية:"}
                  </label>
                  <input
                    type="text"
                    value={auditorCert}
                    onChange={(e) => setAuditorCert(e.target.value)}
                    className="w-full p-2.5 rounded-xl bg-background border border-border font-bold text-foreground text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-foreground block">
                  {isEnglish ? "Auditor Verification Notes & Sign-off Statement:" : "ملاحظات الفحص المستقل وإقرار المصادقة البشرية:"}
                </label>
                <textarea
                  rows={3}
                  value={reviewNotes}
                  onChange={(e) => setReviewNotes(e.target.value)}
                  className="w-full p-3 rounded-xl bg-background border border-border text-xs leading-relaxed text-foreground font-medium"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
              <button
                onClick={() => setActiveMessageForHumanReview(null)}
                className="px-4 py-2.5 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground text-xs font-bold border border-border"
              >
                {isEnglish ? "Cancel" : "إلغاء"}
              </button>

              <button
                onClick={handleConfirmHumanReview}
                className="px-5 py-2.5 rounded-xl bg-success text-success-foreground text-xs font-bold hover:bg-success/90 transition-all flex items-center gap-2 shadow-xs"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>{isEnglish ? "Confirm Binding Human Sign-off" : "تأكيد المصادقة والاعتماد البشري الملزم"}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartAuditAiAssistantSuite;
