import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import {
  Library,
  BookOpen,
  ShieldCheck,
  FileText,
  Layers,
  ListChecks,
  FileOutput,
  Award,
  Users,
  Search,
  ChevronDown,
  ChevronLeft,
  ExternalLink,
  Zap,
  CheckCircle2,
  Clock,
  AlertTriangle,
  History,
  Building2,
  Globe,
  Landmark,
  Scale,
  Receipt,
  GraduationCap,
  FileCheck2,
  ArrowRight,
  Filter,
  Eye,
  PlusCircle,
  Copy,
  Info
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  LibraryCategoryKey,
  LibraryDocumentItem,
  SectorAuditGuide,
  EducationalPracticalCase,
  BilingualGlossaryTerm,
  ActiveEngagementForWorkflow,
  InstantiatedWorkflowRecord,
} from "./smart-audit-library-types";
import {
  INITIAL_LIBRARY_DOCUMENTS,
  INITIAL_SECTOR_GUIDES,
  INITIAL_PRACTICAL_CASES,
  INITIAL_BILINGUAL_GLOSSARY,
  INITIAL_ACTIVE_ENGAGEMENTS,
  INITIAL_INSTANTIATED_WORKFLOWS,
} from "./smart-audit-library-mock-data";

export interface SmartAuditProfessionalLibrarySuiteProps {
  initialTab?: "templates" | "policies_sop" | "sectors" | "cases" | "glossary";
  onNavigateModule?: (path: string) => void;
}

export const SmartAuditProfessionalLibrarySuite: React.FC<SmartAuditProfessionalLibrarySuiteProps> = ({
  initialTab = "templates",
}) => {
  // Main Suite Navigation Tabs
  const [activeTab, setActiveTab] = useState<"templates" | "policies_sop" | "sectors" | "cases" | "glossary">(initialTab);

  // Search & Global Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSubCategory, setSelectedSubCategory] = useState<string>("ALL");

  // State for Document & Workflow Actions
  const [documents] = useState<LibraryDocumentItem[]>(INITIAL_LIBRARY_DOCUMENTS);
  const [instantiatedWorkflows, setInstantiatedWorkflows] = useState<InstantiatedWorkflowRecord[]>(INITIAL_INSTANTIATED_WORKFLOWS);
  const [activeEngagements] = useState<ActiveEngagementForWorkflow[]>(INITIAL_ACTIVE_ENGAGEMENTS);

  // Modals & Drawers
  const [selectedDocForPreview, setSelectedDocForPreview] = useState<LibraryDocumentItem | null>(null);
  const [selectedDocForWorkflow, setSelectedDocForWorkflow] = useState<LibraryDocumentItem | null>(null);
  const [selectedDocForVersions, setSelectedDocForVersions] = useState<LibraryDocumentItem | null>(null);
  const [selectedCaseForDetail, setSelectedCaseForDetail] = useState<EducationalPracticalCase | null>(null);
  const [selectedSectorForDetail, setSelectedSectorForDetail] = useState<SectorAuditGuide | null>(null);

  // Workflow Instantiation Form State
  const [selectedEngagementId, setSelectedEngagementId] = useState<string>(activeEngagements[0]?.id || "");
  const [customWorkflowScope, setCustomWorkflowScope] = useState("");
  const [selectedWorkflowStage, setSelectedWorkflowStage] = useState<string>("التخطيط وتحديد النطاق");
  const [invocationSuccessNotice, setInvocationSuccessNotice] = useState<string | null>(null);

  // Glossary Filters
  const [glossaryCategoryFilter, setGlossaryCategoryFilter] = useState<string>("ALL");

  // --------------------------------------------------------------------------
  // FILTERED COLLECTIONS
  // --------------------------------------------------------------------------

  // 1. Templates & Working Models (Categories: Planning, Programs, RCM, WP, Checklists, Reports, QA, Minutes, Tracking)
  const templateCategoryKeys: LibraryCategoryKey[] = useMemo(
    () => [
      "PLANNING_TEMPLATES",
      "AUDIT_PROGRAMS",
      "RCM_MATRICES",
      "WORKING_PAPERS",
      "CHECKLISTS",
      "REPORTING_TEMPLATES",
      "QUALITY_TEMPLATES",
      "MEETING_MINUTES",
      "RECOMMENDATION_TRACKING",
    ],
    []
  );

  const filteredTemplates = useMemo(() => {
    return documents.filter((doc) => {
      const isTemplateCategory = templateCategoryKeys.includes(doc.categoryKey);
      if (!isTemplateCategory) return false;

      const matchesSearch =
        !searchQuery ||
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.fields.some((f) => f.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCat =
        selectedSubCategory === "ALL" || doc.categoryKey === selectedSubCategory;

      return matchesSearch && matchesCat;
    });
  }, [documents, templateCategoryKeys, searchQuery, selectedSubCategory]);

  // 2. Policies, SOPs & Guidelines (Categories: POLICIES, SOPS, GUIDELINES)
  const policyCategoryKeys: LibraryCategoryKey[] = useMemo(
    () => ["POLICIES", "SOPS", "GUIDELINES"],
    []
  );

  const filteredPolicies = useMemo(() => {
    return documents.filter((doc) => {
      const isPolicyCat = policyCategoryKeys.includes(doc.categoryKey);
      if (!isPolicyCat) return false;

      const matchesSearch =
        !searchQuery ||
        doc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        doc.summary.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCat =
        selectedSubCategory === "ALL" || doc.categoryKey === selectedSubCategory;

      return matchesSearch && matchesCat;
    });
  }, [documents, policyCategoryKeys, searchQuery, selectedSubCategory]);

  // 3. Sector Guides
  const filteredSectors = useMemo(() => {
    return INITIAL_SECTOR_GUIDES.filter((sec) => {
      return (
        !searchQuery ||
        sec.sectorNameAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sec.sectorNameEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sec.regulatoryBodyAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
        sec.keyRisks.some((k) => k.riskTitle.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    });
  }, [searchQuery]);

  // 4. Practical Cases
  const filteredCases = useMemo(() => {
    return INITIAL_PRACTICAL_CASES.filter((c) => {
      return (
        !searchQuery ||
        c.titleAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.titleEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.sector.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.scenarioContext.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.redFlagsDetected.some((r) => r.toLowerCase().includes(searchQuery.toLowerCase()))
      );
    });
  }, [searchQuery]);

  // 5. Bilingual Glossary
  const filteredGlossary = useMemo(() => {
    return INITIAL_BILINGUAL_GLOSSARY.filter((term) => {
      const matchesSearch =
        !searchQuery ||
        term.termAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
        term.termEn.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (term.acronym && term.acronym.toLowerCase().includes(searchQuery.toLowerCase())) ||
        term.definitionAr.toLowerCase().includes(searchQuery.toLowerCase()) ||
        term.definitionEn.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCat =
        glossaryCategoryFilter === "ALL" || term.category === glossaryCategoryFilter;

      return matchesSearch && matchesCat;
    });
  }, [searchQuery, glossaryCategoryFilter]);

  // --------------------------------------------------------------------------
  // WORKFLOW INVOCATION HANDLER
  // --------------------------------------------------------------------------
  const handleOpenWorkflowModal = (doc: LibraryDocumentItem) => {
    setSelectedDocForWorkflow(doc);
    setSelectedWorkflowStage(doc.targetWorkflowStage);
    setCustomWorkflowScope(
      `استدعاء القالب [${doc.code}] للربط المباشر مع سير العمل الميداني للمهمة المحددة وتوليد نسخة العمل الرقمية.`
    );
  };

  const handleConfirmWorkflowInvocation = () => {
    if (!selectedDocForWorkflow) return;

    const targetEng = activeEngagements.find((e) => e.id === selectedEngagementId);
    const newRecord: InstantiatedWorkflowRecord = {
      id: `INST-${Date.now().toString().slice(-4)}`,
      templateId: selectedDocForWorkflow.id,
      templateCode: selectedDocForWorkflow.code,
      templateTitle: selectedDocForWorkflow.title,
      engagementId: selectedEngagementId,
      engagementTitle: targetEng?.title || "مهمة غير مسماة",
      targetModule: selectedDocForWorkflow.linkedModule,
      targetWorkflowStage: selectedWorkflowStage,
      instantiatedAt: new Date().toISOString().replace("T", " ").slice(0, 16),
      instantiatedBy: "المراجع المعتمد (المستخدم الحالي)",
      customScopeNotes: customWorkflowScope,
      status: "ACTIVE_IN_WORKFLOW",
    };

    setInstantiatedWorkflows((prev) => [newRecord, ...prev]);
    setInvocationSuccessNotice(
      `تم استدعاء القالب [${selectedDocForWorkflow.code}] بنجاح إلى المهمة (${newRecord.engagementTitle}). يمكنك الانتقال الفوري للوحدة لتنفيذ العمل.`
    );
    setSelectedDocForWorkflow(null);

    // Auto-dismiss notification after 8 seconds
    setTimeout(() => {
      setInvocationSuccessNotice(null);
    }, 8000);
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-bottom-2 duration-300 pb-16 font-sans">
      {/* ========================================================================= */}
      {/* 1. EXECUTIVE HERO BANNER & INTELLECTUAL PROPERTY GOVERNANCE                */}
      {/* ========================================================================= */}
      <div className="bg-gradient-to-r from-primary/15 via-primary/5 to-secondary/40 border border-primary/20 rounded-3xl p-6 sm:p-8 shadow-xs relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3">
            <div className="flex items-center gap-2.5 flex-wrap">
              <span className="px-3.5 py-1 rounded-full text-xs font-black bg-primary text-primary-foreground shadow-xs flex items-center gap-2">
                <Library className="h-4 w-4" />
                المكتبة المهنية الذكية للمراجعة الداخلية
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-secondary text-foreground border border-border">
                15 محوراً مهنياً معتمداً • GIAS 2024 & COSO
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-success/15 text-success border border-success/30 flex items-center gap-1.5">
                <CheckCircle2 className="h-3.5 w-3.5" />
                محتوى أصلي مرخص نظامياً
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight">
              المكتبة الرقمية الشاملة والمستودع المنهجي الموحد
            </h1>

            <p className="text-xs sm:text-sm text-muted-foreground max-w-4xl leading-relaxed font-medium">
              المنظومة الرقمية المركزية لسياسات وإجراءات وأدلة وقوالب المراجعة الداخلية، المرتبطة عضوياً بسير عمل المنصة لتمكين استدعاء النماذج وتوليد أوراق العمل فورياً داخل المهام بدل التنزيل الخارجي، مع إدارة معيارية للإصدارات وتواريخ الاعتماد والمراجع المهنية.
            </p>
          </div>

          <div className="flex flex-wrap lg:flex-col gap-2 shrink-0">
            <Link
              to="/audit-workflow"
              className="px-4 py-2.5 rounded-2xl bg-primary text-primary-foreground text-xs font-bold transition-all flex items-center justify-center gap-2 shadow-xs hover:bg-primary/90"
            >
              <Zap className="h-4 w-4" />
              أتمتة مسارات العمل (Workflow)
            </Link>
            <Link
              to="/quality-dashboard"
              className="px-4 py-2.5 rounded-2xl bg-secondary hover:bg-secondary/80 text-foreground border border-border text-xs font-bold transition-all flex items-center justify-center gap-2"
            >
              <Award className="h-4 w-4 text-primary" />
              لوحة مؤشرات الجودة (QAIP)
            </Link>
          </div>
        </div>

        {/* Global Key Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mt-6 pt-6 border-t border-border/70">
          <div className="bg-card/90 rounded-2xl p-3 border border-border text-center">
            <span className="text-[11px] text-muted-foreground block font-medium">القوالب والنماذج التشغيلية</span>
            <span className="text-xl font-bold text-primary font-mono">18 قالباً تنفيذياً</span>
          </div>
          <div className="bg-card/90 rounded-2xl p-3 border border-border text-center">
            <span className="text-[11px] text-muted-foreground block font-medium">السياسات والإجراءات (SOPs)</span>
            <span className="text-xl font-bold text-foreground font-mono">10 سياسات وأدلة</span>
          </div>
          <div className="bg-card/90 rounded-2xl p-3 border border-border text-center">
            <span className="text-[11px] text-muted-foreground block font-medium">أدلة القطاعات المتخصصة</span>
            <span className="text-xl font-bold text-foreground font-mono">7 قطاعات استراتيجية</span>
          </div>
          <div className="bg-card/90 rounded-2xl p-3 border border-border text-center">
            <span className="text-[11px] text-muted-foreground block font-medium">الحالات العملية الاستقصائية</span>
            <span className="text-xl font-bold text-foreground font-mono">5 حالات واقعية</span>
          </div>
          <div className="bg-card/90 rounded-2xl p-3 border border-border text-center col-span-2 sm:col-span-1">
            <span className="text-[11px] text-muted-foreground block font-medium">قاموس المصطلحات المزدوج</span>
            <span className="text-xl font-bold text-primary font-mono">50+ مصطلحاً معيارياً</span>
          </div>
        </div>

        {/* Legal & Intellectual Property Guarantee Banner */}
        <div className="mt-4 p-3 rounded-2xl bg-background/80 border border-border flex items-start gap-3 text-xs leading-relaxed">
          <ShieldCheck className="h-4 w-4 text-primary shrink-0 mt-0.5" />
          <p className="text-muted-foreground">
            <strong className="text-foreground">إقرار الأصالة والامتثال الفكري: </strong>
            كافة محتويات المكتبة المهنية طُورت كأعمال أصلية متوافقة مع الأطر والمبادئ العامة المفتوحة الصادرة عن معهد المدققين الداخليين (IIA GIAS 2024 Open Principles) ولجنة المنظمات الراعية (COSO) والأنظمة الصادرة عن الجهات الرقابية السعودية (هيئة السوق المالية، البنك المركزي، الديوان العام للمحاسبة)، دون استخدام أي مواد تجارية محمية دون ترخيص.
          </p>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. INSTANTIATION SUCCESS ALERT BANNER                                     */}
      {/* ========================================================================= */}
      {invocationSuccessNotice && (
        <div className="p-4 rounded-2xl bg-success/15 border border-success/30 flex items-center justify-between gap-4 animate-in fade-in slide-in-from-top-1">
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-5 w-5 text-success shrink-0" />
            <p className="text-xs font-bold text-foreground">{invocationSuccessNotice}</p>
          </div>
          <button
            onClick={() => setInvocationSuccessNotice(null)}
            className="text-xs text-muted-foreground hover:text-foreground font-bold px-2 py-1 rounded-lg bg-card border border-border shrink-0"
          >
            إغلاق
          </button>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. ACTIVE WORKFLOW INSTANTIATIONS QUICK BAR                               */}
      {/* ========================================================================= */}
      {instantiatedWorkflows.length > 0 && (
        <div className="bg-card rounded-2xl border border-border p-4 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Zap className="h-4 w-4 text-primary" />
              <h3 className="text-xs font-bold text-foreground">
                القوالب المستدعاة قيد التشغيل في سير العمل النشط ({instantiatedWorkflows.length})
              </h3>
            </div>
            <span className="text-[10px] text-muted-foreground">
              مرتبطة بالمهام الرقابية الميدانية
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {instantiatedWorkflows.slice(0, 3).map((inst) => (
              <div
                key={inst.id}
                className="p-3 rounded-xl bg-secondary/40 border border-border hover:border-primary/40 transition-all flex flex-col justify-between gap-2"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary/10 text-primary">
                      {inst.templateCode}
                    </span>
                    <span className="text-[10px] text-muted-foreground font-mono">{inst.instantiatedAt}</span>
                  </div>
                  <h4 className="text-xs font-bold text-foreground mt-1 line-clamp-1">{inst.templateTitle}</h4>
                  <p className="text-[11px] text-muted-foreground line-clamp-1 mt-0.5">{inst.engagementTitle}</p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-border/60">
                  <span className="text-[10px] font-bold text-success flex items-center gap-1">
                    <CheckCircle2 className="h-3 w-3" />
                    مفعل في {inst.targetWorkflowStage}
                  </span>
                  <Link
                    to={inst.targetModule}
                    className="text-[11px] font-bold text-primary hover:underline flex items-center gap-1"
                  >
                    فتح الوحدة
                    <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. UNIFIED SEARCH & FILTER BAR                                            */}
      {/* ========================================================================= */}
      <div className="bg-card rounded-2xl border border-border p-3.5 shadow-xs flex flex-col md:flex-row items-center gap-3">
        <div className="relative flex-1 w-full">
          <Search className="absolute right-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="بحث فوري في كامل المكتبة (العنوان، الكود، المعايير، الحقول، المصطلحات، القطاعات)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-4 pr-10 py-2.5 bg-secondary/50 rounded-xl border border-border text-xs font-bold text-foreground focus:outline-none focus:ring-2 focus:ring-primary/20"
          />
        </div>
        {searchQuery && (
          <button
            onClick={() => setSearchQuery("")}
            className="px-3 py-2 rounded-xl text-xs font-bold text-muted-foreground hover:bg-secondary border border-border shrink-0"
          >
            مسح البحث
          </button>
        )}
      </div>

      {/* ========================================================================= */}
      {/* 5. PRIMARY FIVE MAIN SUITE TABS NAVIGATION                                */}
      {/* ========================================================================= */}
      <div className="flex items-center gap-1.5 p-1.5 bg-secondary/60 rounded-2xl border border-border overflow-x-auto custom-scrollbar">
        <button
          onClick={() => {
            setActiveTab("templates");
            setSelectedSubCategory("ALL");
          }}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all whitespace-nowrap flex-1 justify-center",
            activeTab === "templates"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <FileOutput className="h-4 w-4" />
          <span>1. نماذج وقوالب العمليات (Templates)</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold bg-background/20">
            {filteredTemplates.length}
          </span>
        </button>

        <button
          onClick={() => {
            setActiveTab("policies_sop");
            setSelectedSubCategory("ALL");
          }}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all whitespace-nowrap flex-1 justify-center",
            activeTab === "policies_sop"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <BookOpen className="h-4 w-4" />
          <span>2. السياسات والإجراءات (Policies & SOPs)</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold bg-background/20">
            {filteredPolicies.length}
          </span>
        </button>

        <button
          onClick={() => {
            setActiveTab("sectors");
            setSelectedSubCategory("ALL");
          }}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all whitespace-nowrap flex-1 justify-center",
            activeTab === "sectors"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Building2 className="h-4 w-4" />
          <span>3. أدلة القطاعات المتخصصة (Sectors)</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold bg-background/20">
            7 قطاعات
          </span>
        </button>

        <button
          onClick={() => {
            setActiveTab("cases");
            setSelectedSubCategory("ALL");
          }}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all whitespace-nowrap flex-1 justify-center",
            activeTab === "cases"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <GraduationCap className="h-4 w-4" />
          <span>4. حالات عملية تعليمية (Case Studies)</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold bg-background/20">
            5 حالات
          </span>
        </button>

        <button
          onClick={() => {
            setActiveTab("glossary");
            setSelectedSubCategory("ALL");
          }}
          className={cn(
            "flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-black transition-all whitespace-nowrap flex-1 justify-center",
            activeTab === "glossary"
              ? "bg-primary text-primary-foreground shadow-xs"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          <Globe className="h-4 w-4" />
          <span>5. قاموس المصطلحات (Glossary)</span>
          <span className="text-[10px] px-2 py-0.5 rounded-full font-mono font-bold bg-background/20">
            50+ مصطلح
          </span>
        </button>
      </div>

      {/* ========================================================================= */}
      {/* TAB 1: OPERATIONAL TEMPLATES & MODELS                                      */}
      {/* ========================================================================= */}
      {activeTab === "templates" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          {/* Sub-Category Pills for Templates */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
            {[
              { key: "ALL", label: "كافة القوالب والنماذج" },
              { key: "PLANNING_TEMPLATES", label: "نماذج التخطيط" },
              { key: "AUDIT_PROGRAMS", label: "برامج المراجعة" },
              { key: "RCM_MATRICES", label: "مصفوفات RCM" },
              { key: "WORKING_PAPERS", label: "أوراق العمل" },
              { key: "CHECKLISTS", label: "قوائم التحقق" },
              { key: "REPORTING_TEMPLATES", label: "نماذج التقارير" },
              { key: "QUALITY_TEMPLATES", label: "نماذج الجودة QAIP" },
              { key: "MEETING_MINUTES", label: "محاضر الاجتماعات" },
              { key: "RECOMMENDATION_TRACKING", label: "متابعة التوصيات" },
            ].map((sub) => (
              <button
                key={sub.key}
                onClick={() => setSelectedSubCategory(sub.key)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                  selectedSubCategory === sub.key
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {sub.label}
              </button>
            ))}
          </div>

          {/* Templates Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTemplates.map((tmpl) => (
              <div
                key={tmpl.id}
                className="bg-card rounded-2xl border border-border hover:border-primary/40 transition-all p-5 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  {/* Card Header & Badges */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary/10 text-primary">
                          {tmpl.code}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-secondary text-foreground">
                          {tmpl.categoryLabelAr}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-success/15 text-success font-bold">
                          {tmpl.version}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-foreground leading-snug">{tmpl.title}</h3>
                      <p className="text-[11px] text-muted-foreground font-mono">{tmpl.titleEn}</p>
                    </div>

                    <span className="p-2 rounded-xl bg-secondary text-primary shrink-0">
                      <FileOutput className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {tmpl.summary}
                  </p>

                  {/* Governance & Version Meta */}
                  <div className="p-2.5 rounded-xl bg-secondary/40 border border-border/70 space-y-1.5 text-[11px]">
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>تاريخ الاعتماد: <strong className="text-foreground">{tmpl.approvedDate}</strong></span>
                      <span>المسؤول: <strong className="text-foreground">{tmpl.approvedBy}</strong></span>
                    </div>
                    <div className="text-muted-foreground truncate">
                      <span>المرجعية: </span>
                      <span className="text-foreground font-medium">{tmpl.authoritativeReferences[0]}</span>
                    </div>
                  </div>

                  {/* Fields Checklist Pill Preview */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-muted-foreground block">الحقول ومكونات القالب ({tmpl.fields.length}):</span>
                    <div className="flex flex-wrap gap-1">
                      {tmpl.fields.slice(0, 3).map((f, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-secondary text-foreground truncate max-w-[200px]">
                          ✓ {f}
                        </span>
                      ))}
                      {tmpl.fields.length > 3 && (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-muted text-muted-foreground font-bold">
                          +{tmpl.fields.length - 3} حقول
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Card Actions Footer */}
                <div className="pt-3 border-t border-border flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setSelectedDocForPreview(tmpl)}
                      className="px-3 py-1.5 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground text-xs font-bold transition-all flex items-center gap-1 border border-border"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      معاينة
                    </button>
                    <button
                      onClick={() => setSelectedDocForVersions(tmpl)}
                      className="px-2.5 py-1.5 rounded-xl bg-secondary hover:bg-secondary/80 text-muted-foreground text-xs font-bold transition-all flex items-center gap-1 border border-border"
                      title="سجل الإصدارات والمرجعيات"
                    >
                      <History className="h-3.5 w-3.5" />
                      الإصدارات
                    </button>
                  </div>

                  {/* The Core Requirement: Direct Workflow Invocation Button */}
                  <button
                    onClick={() => handleOpenWorkflowModal(tmpl)}
                    className="px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-all flex items-center gap-1.5 shadow-xs"
                  >
                    <Zap className="h-3.5 w-3.5" />
                    استدعاء داخل سير العمل
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 2: POLICIES, SOPS & GUIDANCE MANUALS                                  */}
      {/* ========================================================================= */}
      {activeTab === "policies_sop" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          {/* Sub-Category Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
            {[
              { key: "ALL", label: "كافة السياسات والإجراءات" },
              { key: "POLICIES", label: "سياسات المراجعة الداخلية" },
              { key: "SOPS", label: "الإجراءات التشغيلية القياسية (SOPs)" },
              { key: "GUIDELINES", label: "الأدلة الإرشادية والمنهجية" },
            ].map((sub) => (
              <button
                key={sub.key}
                onClick={() => setSelectedSubCategory(sub.key)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                  selectedSubCategory === sub.key
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {sub.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredPolicies.map((pol) => (
              <div
                key={pol.id}
                className="bg-card rounded-2xl border border-border hover:border-primary/40 transition-all p-5 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary/10 text-primary">
                          {pol.code}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-secondary text-foreground">
                          {pol.subCategory}
                        </span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-success/15 text-success font-bold">
                          {pol.version}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-foreground leading-snug">{pol.title}</h3>
                      <p className="text-[11px] text-muted-foreground font-mono">{pol.titleEn}</p>
                    </div>

                    <span className="p-2 rounded-xl bg-secondary text-primary shrink-0">
                      <BookOpen className="h-4 w-4" />
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {pol.summary}
                  </p>

                  <div className="p-2.5 rounded-xl bg-secondary/40 border border-border/70 space-y-1 text-[11px]">
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>تاريخ الاعتماد: <strong className="text-foreground">{pol.approvedDate}</strong></span>
                      <span>المعتمد: <strong className="text-foreground">{pol.approvedBy}</strong></span>
                    </div>
                    <div className="text-muted-foreground truncate">
                      <span>المرجع: </span>
                      <span className="text-foreground font-medium">{pol.authoritativeReferences[0]}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setSelectedDocForPreview(pol)}
                      className="px-3 py-1.5 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground text-xs font-bold transition-all flex items-center gap-1 border border-border"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      عرض الدليل
                    </button>
                    <button
                      onClick={() => setSelectedDocForVersions(pol)}
                      className="px-2.5 py-1.5 rounded-xl bg-secondary hover:bg-secondary/80 text-muted-foreground text-xs font-bold transition-all flex items-center gap-1 border border-border"
                    >
                      <History className="h-3.5 w-3.5" />
                      الإصدارات
                    </button>
                  </div>

                  <Link
                    to={pol.linkedModule}
                    className="px-3.5 py-1.5 rounded-xl bg-secondary hover:bg-secondary/80 text-primary text-xs font-bold transition-all flex items-center gap-1.5 border border-primary/20"
                  >
                    <span>فتح في {pol.linkedModuleName}</span>
                    <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 3: SECTOR-SPECIFIC AUDIT GUIDES (7 SECTORS)                           */}
      {/* ========================================================================= */}
      {activeTab === "sectors" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredSectors.map((sector) => (
              <div
                key={sector.id}
                className="bg-card rounded-2xl border border-border hover:border-primary/40 transition-all p-5 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary/10 text-primary">
                        {sector.sectorKey.toUpperCase()}
                      </span>
                      <h3 className="text-sm font-bold text-foreground leading-snug">{sector.sectorNameAr}</h3>
                      <p className="text-[11px] text-muted-foreground font-mono">{sector.sectorNameEn}</p>
                    </div>
                    <span className="p-2.5 rounded-xl bg-secondary text-primary shrink-0">
                      <Building2 className="h-5 w-5" />
                    </span>
                  </div>

                  <div className="p-2.5 rounded-xl bg-secondary/40 border border-border/70 text-[11px] space-y-1">
                    <div className="text-muted-foreground">
                      الجهة الرقابية: <strong className="text-foreground">{sector.regulatoryBodyAr}</strong>
                    </div>
                    <div className="text-muted-foreground truncate">
                      المعايير: <span className="text-foreground font-medium">{sector.governingStandards[0]}</span>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground line-clamp-2">
                    {sector.strategicRiskProfile}
                  </p>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-muted-foreground block">أبرز المخاطر المتخصصة:</span>
                    <div className="space-y-1">
                      {sector.keyRisks.slice(0, 2).map((r, idx) => (
                        <div key={idx} className="text-[11px] p-2 rounded-lg bg-secondary/30 flex items-center justify-between gap-2">
                          <span className="truncate text-foreground font-medium">{r.riskTitle}</span>
                          <span className={cn(
                            "text-[9px] font-bold px-1.5 py-0.5 rounded shrink-0",
                            r.impactLevel === "CRITICAL" ? "bg-destructive/15 text-destructive" : "bg-warning/15 text-warning"
                          )}>
                            {r.impactLevel}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedSectorForDetail(sector)}
                    className="px-3 py-1.5 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground text-xs font-bold transition-all flex items-center gap-1 border border-border"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    الدليل والبرامج الكاملة
                  </button>

                  <Link
                    to="/audit-programs"
                    className="text-xs font-bold text-primary hover:underline flex items-center gap-1"
                  >
                    {sector.coreAuditPrograms.length} برامج فحص
                    <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 4: EDUCATIONAL PRACTICAL CASES (5 CASES)                              */}
      {/* ========================================================================= */}
      {activeTab === "cases" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredCases.map((c) => (
              <div
                key={c.id}
                className="bg-card rounded-2xl border border-border hover:border-primary/40 transition-all p-5 shadow-xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary/10 text-primary">
                          {c.code}
                        </span>
                        <span className={cn(
                          "text-[10px] font-bold px-2 py-0.5 rounded",
                          c.difficulty === "EXPERT"
                            ? "bg-destructive/15 text-destructive"
                            : c.difficulty === "ADVANCED"
                            ? "bg-warning/15 text-warning"
                            : "bg-primary/15 text-primary"
                        )}>
                          مستوى {c.difficulty}
                        </span>
                        <span className="text-[10px] text-muted-foreground">{c.sector}</span>
                      </div>
                      <h3 className="text-sm font-bold text-foreground leading-snug">{c.titleAr}</h3>
                      <p className="text-[11px] text-muted-foreground font-mono">{c.titleEn}</p>
                    </div>

                    <span className="p-2 rounded-xl bg-secondary text-primary shrink-0">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                    {c.scenarioContext}
                  </p>

                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold text-destructive flex items-center gap-1">
                      <AlertTriangle className="h-3.5 w-3.5" />
                      مؤشرات الخطر والإنذار المبكر (Red Flags):
                    </span>
                    <ul className="space-y-1">
                      {c.redFlagsDetected.slice(0, 2).map((rf, idx) => (
                        <li key={idx} className="text-[11px] text-muted-foreground bg-secondary/30 p-2 rounded-lg flex items-start gap-1.5">
                          <span className="text-destructive font-bold">•</span>
                          <span className="line-clamp-2">{rf}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-3 border-t border-border flex items-center justify-between gap-2">
                  <button
                    onClick={() => setSelectedCaseForDetail(c)}
                    className="px-3.5 py-1.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-all flex items-center gap-1.5 shadow-xs"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    تحليل الحالة والدروس المستفادة
                  </button>

                  <Link
                    to={c.linkedModule}
                    className="text-xs font-bold text-muted-foreground hover:text-foreground flex items-center gap-1"
                  >
                    الانتقال للوحدة
                    <ArrowRight className="h-3 w-3 rtl:rotate-180" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* TAB 5: BILINGUAL INTERNAL AUDIT GLOSSARY (50+ TERMS)                      */}
      {/* ========================================================================= */}
      {activeTab === "glossary" && (
        <div className="space-y-4 animate-in fade-in duration-200">
          {/* Glossary Categories */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 custom-scrollbar">
            {[
              { key: "ALL", label: "كافة المصطلحات (50+)" },
              { key: "GOVERNANCE", label: "الحوكمة والقيادة" },
              { key: "STANDARDS", label: "المعايير والمنهجية" },
              { key: "RISK_CONTROL", label: "المخاطر والضوابط" },
              { key: "FIELDWORK", label: "العمل الميداني والأدلة" },
              { key: "QUALITY", label: "ضمان الجودة (QAIP)" },
              { key: "REPORTING", label: "التقارير والمتابعة" },
            ].map((sub) => (
              <button
                key={sub.key}
                onClick={() => setGlossaryCategoryFilter(sub.key)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap",
                  glossaryCategoryFilter === sub.key
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "bg-secondary text-muted-foreground hover:text-foreground"
                )}
              >
                {sub.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {filteredGlossary.map((term) => (
              <div
                key={term.id}
                className="bg-card rounded-2xl border border-border p-4 shadow-xs space-y-3 hover:border-primary/40 transition-all flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-secondary text-foreground">
                      {term.categoryAr}
                    </span>
                    {term.acronym && (
                      <span className="text-xs font-mono font-black px-2.5 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20">
                        {term.acronym}
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-foreground">{term.termAr}</h4>
                    <p className="text-xs text-muted-foreground font-mono">{term.termEn}</p>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-border/70 text-xs">
                    <p className="text-foreground leading-relaxed">
                      {term.definitionAr}
                    </p>
                    <p className="text-[11px] text-muted-foreground font-mono leading-relaxed bg-secondary/30 p-2 rounded-lg border border-border/50">
                      {term.definitionEn}
                    </p>
                  </div>
                </div>

                <div className="pt-2 border-t border-border/60 text-[11px] space-y-1">
                  <div className="text-muted-foreground">
                    المرجع: <strong className="text-foreground">{term.standardReference}</strong>
                  </div>
                  <div className="text-muted-foreground text-[10px] italic">
                    التطبيق العملي: {term.practicalUsageAudit}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 1: WORKFLOW INVOCATION ENGINE (THE CRITICAL REQUIREMENT)            */}
      {/* ========================================================================= */}
      {selectedDocForWorkflow && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card border border-border rounded-3xl max-w-2xl w-full p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-primary/15 text-primary flex items-center gap-1.5 w-fit mb-1.5">
                  <Zap className="h-3.5 w-3.5" />
                  استدعاء القالب إلى سير عمل المنصة المباشر
                </span>
                <h3 className="text-lg font-bold text-foreground">
                  {selectedDocForWorkflow.title}
                </h3>
                <p className="text-xs text-muted-foreground font-mono">
                  {selectedDocForWorkflow.code} • {selectedDocForWorkflow.version}
                </p>
              </div>

              <button
                onClick={() => setSelectedDocForWorkflow(null)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold p-2 rounded-xl hover:bg-secondary"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-secondary/40 border border-border space-y-2">
                <span className="text-muted-foreground block font-medium">الوحدة المستهدفة في المنصة:</span>
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-foreground">{selectedDocForWorkflow.linkedModuleName}</span>
                  <span className="text-xs font-mono text-primary font-bold">{selectedDocForWorkflow.linkedModule}</span>
                </div>
              </div>

              {/* Engagement Selector */}
              <div className="space-y-1.5">
                <label className="font-bold text-foreground block">
                  اختر المهمة الرقابية المستهدفة لربط القالب بها:
                </label>
                <select
                  value={selectedEngagementId}
                  onChange={(e) => setSelectedEngagementId(e.target.value)}
                  className="w-full p-3 rounded-xl bg-background border border-border text-xs font-bold text-foreground focus:ring-2 focus:ring-primary/20"
                >
                  {activeEngagements.map((eng) => (
                    <option key={eng.id} value={eng.id}>
                      {eng.title} — ({eng.leadAuditor} • {eng.phase})
                    </option>
                  ))}
                </select>
              </div>

              {/* Workflow Stage */}
              <div className="space-y-1.5">
                <label className="font-bold text-foreground block">
                  مرحلة سير العمل المراد إدراج القالب فيها:
                </label>
                <select
                  value={selectedWorkflowStage}
                  onChange={(e) => setSelectedWorkflowStage(e.target.value)}
                  className="w-full p-3 rounded-xl bg-background border border-border text-xs font-bold text-foreground focus:ring-2 focus:ring-primary/20"
                >
                  <option value="التخطيط وتحديد النطاق">مرحلة التخطيط وتحديد النطاق</option>
                  <option value="العمل الميداني والفحص">مرحلة العمل الميداني والفحص</option>
                  <option value="صياغة ومناقشة التقارير">مرحلة صياغة ومناقشة التقارير</option>
                  <option value="متابعة المعالجة والإغلاق">مرحلة متابعة المعالجة والإغلاق</option>
                  <option value="الحوكمة وضمان الجودة">مرحلة الحوكمة وضمان الجودة</option>
                </select>
              </div>

              {/* Custom Scope Notes */}
              <div className="space-y-1.5">
                <label className="font-bold text-foreground block">
                  ملاحظات تخصيص النطاق وحدود الفحص لهذه النسخة:
                </label>
                <textarea
                  rows={3}
                  value={customWorkflowScope}
                  onChange={(e) => setCustomWorkflowScope(e.target.value)}
                  className="w-full p-3 rounded-xl bg-background border border-border text-xs font-medium text-foreground focus:ring-2 focus:ring-primary/20 leading-relaxed"
                />
              </div>

              {/* Fields to be instantiated */}
              <div className="space-y-2">
                <span className="font-bold text-foreground block">
                  الحقول الرقمية التي سيتم توليدها تلقائياً في ورقة العمل:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedDocForWorkflow.fields.map((field, idx) => (
                    <div key={idx} className="p-2 rounded-lg bg-secondary/40 border border-border flex items-center gap-2 text-foreground font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5 text-primary shrink-0" />
                      <span className="truncate">{field}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
              <button
                onClick={() => setSelectedDocForWorkflow(null)}
                className="px-4 py-2.5 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground text-xs font-bold transition-all border border-border"
              >
                إلغاء
              </button>

              <button
                onClick={handleConfirmWorkflowInvocation}
                className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-xs"
              >
                <Zap className="h-4 w-4" />
                تأكيد الاستدعاء وإنشاء نسخة العمل المباشرة
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 2: DOCUMENT PREVIEW MODAL                                           */}
      {/* ========================================================================= */}
      {selectedDocForPreview && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card border border-border rounded-3xl max-w-3xl w-full p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1.5">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary/10 text-primary">
                    {selectedDocForPreview.code}
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-success/15 text-success">
                    {selectedDocForPreview.version}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-secondary text-foreground">
                    {selectedDocForPreview.categoryLabelAr}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  {selectedDocForPreview.title}
                </h3>
                <p className="text-xs text-muted-foreground font-mono">
                  {selectedDocForPreview.titleEn}
                </p>
              </div>

              <button
                onClick={() => setSelectedDocForPreview(null)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold p-2 rounded-xl hover:bg-secondary"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border space-y-1">
                <span className="font-bold text-foreground block">الوصف والغرض التشغيلي:</span>
                <p className="text-muted-foreground leading-relaxed">{selectedDocForPreview.summary}</p>
              </div>

              {/* Sections Breakdown */}
              <div className="space-y-3">
                <span className="font-bold text-foreground block">أقسام ومكونات الوثيقة المعتمدة:</span>
                {selectedDocForPreview.fullSections.map((sec, idx) => (
                  <div key={idx} className="p-3.5 rounded-xl bg-card border border-border space-y-1.5">
                    <strong className="text-foreground block">{sec.sectionTitle}</strong>
                    <p className="text-muted-foreground text-[11px] leading-relaxed">{sec.description}</p>
                    <div className="p-2.5 rounded-lg bg-secondary/50 font-mono text-[11px] text-foreground leading-relaxed border border-border/60">
                      {sec.defaultContent}
                    </div>
                  </div>
                ))}
              </div>

              {/* Authoritative References */}
              <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border space-y-1.5">
                <span className="font-bold text-foreground block">المرجعيات والمعايير المستند إليها:</span>
                <ul className="space-y-1 text-muted-foreground">
                  {selectedDocForPreview.authoritativeReferences.map((ref, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="text-primary font-bold">§</span>
                      <span>{ref}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
              <button
                onClick={() => setSelectedDocForPreview(null)}
                className="px-4 py-2.5 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground text-xs font-bold transition-all border border-border"
              >
                إغلاق المعاينة
              </button>

              <button
                onClick={() => {
                  const doc = selectedDocForPreview;
                  setSelectedDocForPreview(null);
                  handleOpenWorkflowModal(doc);
                }}
                className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-xs"
              >
                <Zap className="h-4 w-4" />
                استدعاء القالب للعمل الآن
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 3: VERSION GOVERNANCE & APPROVAL HISTORY MODAL                       */}
      {/* ========================================================================= */}
      {selectedDocForVersions && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card border border-border rounded-3xl max-w-2xl w-full p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-secondary text-foreground flex items-center gap-1.5 w-fit mb-1.5 border border-border">
                  <History className="h-3.5 w-3.5 text-primary" />
                  سجل إدارة الإصدارات والاعتماد الرقابي
                </span>
                <h3 className="text-lg font-bold text-foreground">
                  {selectedDocForVersions.title}
                </h3>
                <p className="text-xs text-muted-foreground font-mono">
                  {selectedDocForVersions.code} • الإصدار الحالي: {selectedDocForVersions.version}
                </p>
              </div>

              <button
                onClick={() => setSelectedDocForVersions(null)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold p-2 rounded-xl hover:bg-secondary"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* Approval Summary Card */}
              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-secondary/40 border border-border">
                <div>
                  <span className="text-[11px] text-muted-foreground block">تاريخ الاعتماد الرسمي:</span>
                  <strong className="text-foreground text-sm font-mono">{selectedDocForVersions.approvedDate}</strong>
                </div>
                <div>
                  <span className="text-[11px] text-muted-foreground block">جهة الاعتماد:</span>
                  <strong className="text-foreground text-sm">{selectedDocForVersions.approvedBy}</strong>
                </div>
                <div>
                  <span className="text-[11px] text-muted-foreground block">المسؤول عن الوثيقة:</span>
                  <strong className="text-foreground text-sm">{selectedDocForVersions.owner}</strong>
                </div>
                <div>
                  <span className="text-[11px] text-muted-foreground block">المراجعة الدورية القادمة:</span>
                  <strong className="text-foreground text-sm font-mono">{selectedDocForVersions.nextReviewDate}</strong>
                </div>
              </div>

              {/* Version Timeline */}
              <div className="space-y-3">
                <span className="font-bold text-foreground block">التسلسل الزمني للإصدارات السابقة:</span>
                <div className="space-y-3 border-r-2 border-primary/30 pr-4 mr-2">
                  {selectedDocForVersions.versionHistory.map((vh, idx) => (
                    <div key={idx} className="relative space-y-1">
                      <span className="absolute -right-[23px] top-1 w-3 h-3 rounded-full bg-primary ring-4 ring-background" />
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold text-primary">{vh.version}</span>
                        <span className="text-muted-foreground font-mono">({vh.approvalDate})</span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-secondary text-foreground">{vh.approvedBy}</span>
                      </div>
                      <p className="text-foreground text-[11px] leading-relaxed">{vh.changeSummary}</p>
                      <span className="text-[10px] text-muted-foreground block">المعد: {vh.author}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Authoritative Standards Referenced */}
              <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border space-y-1.5">
                <span className="font-bold text-foreground block">المرجعيات واللوائح التنظيمية الحاكمة:</span>
                <ul className="space-y-1 text-muted-foreground">
                  {selectedDocForVersions.authoritativeReferences.map((ref, i) => (
                    <li key={i} className="flex items-center gap-1.5">
                      <span className="text-primary font-bold">§</span>
                      <span>{ref}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex justify-end">
              <button
                onClick={() => setSelectedDocForVersions(null)}
                className="px-4 py-2.5 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground text-xs font-bold transition-all border border-border"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 4: PRACTICAL CASE DETAIL MODAL                                      */}
      {/* ========================================================================= */}
      {selectedCaseForDetail && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card border border-border rounded-3xl max-w-3xl w-full p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary/10 text-primary">
                    {selectedCaseForDetail.code}
                  </span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-secondary text-foreground">
                    {selectedCaseForDetail.sector}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground">
                  {selectedCaseForDetail.titleAr}
                </h3>
                <p className="text-xs text-muted-foreground font-mono">
                  {selectedCaseForDetail.titleEn}
                </p>
              </div>

              <button
                onClick={() => setSelectedCaseForDetail(null)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold p-2 rounded-xl hover:bg-secondary"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border space-y-1">
                <span className="font-bold text-foreground block">سياق الحالة والوقائع:</span>
                <p className="text-muted-foreground leading-relaxed">{selectedCaseForDetail.scenarioContext}</p>
              </div>

              {/* 5Cs Structured Finding */}
              <div className="space-y-2">
                <span className="font-bold text-foreground block">صياغة الملاحظة بنموذج العناصر الخمسة (5Cs Model):</span>
                <div className="space-y-2">
                  <div className="p-2.5 rounded-xl bg-card border border-border space-y-1">
                    <strong className="text-primary block">1. الحالة الفعلية (Condition):</strong>
                    <p className="text-muted-foreground">{selectedCaseForDetail.findingFiveCs.condition}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-card border border-border space-y-1">
                    <strong className="text-primary block">2. المعيار المنتهك (Criteria):</strong>
                    <p className="text-muted-foreground">{selectedCaseForDetail.findingFiveCs.criteria}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-card border border-border space-y-1">
                    <strong className="text-primary block">3. السبب الجذري (Cause):</strong>
                    <p className="text-muted-foreground">{selectedCaseForDetail.findingFiveCs.cause}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-card border border-border space-y-1">
                    <strong className="text-primary block">4. الأثر المحتمل (Consequence):</strong>
                    <p className="text-muted-foreground">{selectedCaseForDetail.findingFiveCs.consequence}</p>
                  </div>
                  <div className="p-2.5 rounded-xl bg-card border border-border space-y-1">
                    <strong className="text-primary block">5. التوصية التصحيحية (Corrective Action):</strong>
                    <p className="text-muted-foreground">{selectedCaseForDetail.findingFiveCs.correctiveAction}</p>
                  </div>
                </div>
              </div>

              {/* Evidence Triangulation */}
              <div className="space-y-2">
                <span className="font-bold text-foreground block">الأدلة الإثباتية وتثليث الدليل (Evidence Triangulation):</span>
                <div className="space-y-1.5">
                  {selectedCaseForDetail.evidenceCollected.map((ev, i) => (
                    <div key={i} className="p-2.5 rounded-xl bg-secondary/40 border border-border flex items-center justify-between gap-3">
                      <div>
                        <strong className="text-foreground block">{ev.evidenceName}</strong>
                        <span className="text-muted-foreground text-[11px]">المصدر: {ev.source}</span>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-1 rounded bg-card text-primary shrink-0 border border-border">
                        {ev.verificationMethod}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Educational Lessons */}
              <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border space-y-1.5">
                <span className="font-bold text-foreground block">الدروس المستفادة والضوابط المانعة:</span>
                <ul className="space-y-1 text-muted-foreground">
                  {selectedCaseForDetail.educationalTakeaways.map((takeaway, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-success font-bold">✓</span>
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
              <button
                onClick={() => setSelectedCaseForDetail(null)}
                className="px-4 py-2.5 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground text-xs font-bold transition-all border border-border"
              >
                إغلاق
              </button>

              <Link
                to={selectedCaseForDetail.linkedModule}
                className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-xs"
              >
                فتح وحدة الفحص ذات الصلة
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================================= */}
      {/* MODAL 5: SECTOR GUIDE DETAIL MODAL                                        */}
      {/* ========================================================================= */}
      {selectedSectorForDetail && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-200">
          <div className="bg-card border border-border rounded-3xl max-w-3xl w-full p-6 shadow-xl space-y-5 max-h-[90vh] overflow-y-auto custom-scrollbar">
            <div className="flex items-start justify-between gap-4 border-b border-border pb-4">
              <div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-primary/10 text-primary mb-1 inline-block">
                  {selectedSectorForDetail.sectorKey.toUpperCase()}
                </span>
                <h3 className="text-lg font-bold text-foreground">
                  {selectedSectorForDetail.sectorNameAr}
                </h3>
                <p className="text-xs text-muted-foreground font-mono">
                  {selectedSectorForDetail.sectorNameEn}
                </p>
              </div>

              <button
                onClick={() => setSelectedSectorForDetail(null)}
                className="text-muted-foreground hover:text-foreground text-sm font-bold p-2 rounded-xl hover:bg-secondary"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border space-y-1">
                <span className="font-bold text-foreground block">الملف الرقابي الاستراتيجي:</span>
                <p className="text-muted-foreground leading-relaxed">{selectedSectorForDetail.strategicRiskProfile}</p>
              </div>

              {/* Key Risks & Recommended Controls */}
              <div className="space-y-2">
                <span className="font-bold text-foreground block">المخاطر الحرجة والضوابط الموصى بها:</span>
                <div className="space-y-2">
                  {selectedSectorForDetail.keyRisks.map((kr, i) => (
                    <div key={i} className="p-3 rounded-xl bg-card border border-border space-y-1.5">
                      <div className="flex items-center justify-between">
                        <strong className="text-foreground">{kr.riskTitle}</strong>
                        <span className={cn(
                          "text-[9px] font-bold px-2 py-0.5 rounded",
                          kr.impactLevel === "CRITICAL" ? "bg-destructive/15 text-destructive" : "bg-warning/15 text-warning"
                        )}>
                          {kr.impactLevel}
                        </span>
                      </div>
                      <p className="text-muted-foreground text-[11px]">{kr.description}</p>
                      <div className="p-2 rounded-lg bg-secondary/40 text-[11px] text-foreground">
                        <strong>الضابط الموصى به: </strong> {kr.recommendedControls}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Core Audit Programs */}
              <div className="space-y-2">
                <span className="font-bold text-foreground block">برامج المراجعة الميدانية المتخصصة:</span>
                <div className="space-y-2">
                  {selectedSectorForDetail.coreAuditPrograms.map((cap, i) => (
                    <div key={i} className="p-3 rounded-xl bg-secondary/40 border border-border flex items-center justify-between gap-3">
                      <div>
                        <strong className="text-foreground block">{cap.programName}</strong>
                        <span className="text-muted-foreground text-[11px]">
                          مجالات التركيز: {cap.focusAreas.join(" • ")}
                        </span>
                      </div>
                      <span className="text-xs font-mono font-bold px-2 py-1 rounded bg-card text-primary shrink-0 border border-border">
                        {cap.testProceduresCount} إجراء فحص
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Red Flags & Warning Signs */}
              <div className="p-3.5 rounded-2xl bg-secondary/30 border border-border space-y-1.5">
                <span className="font-bold text-destructive block flex items-center gap-1.5">
                  <AlertTriangle className="h-4 w-4" />
                  مؤشرات الخطر والإنذار المبكر في هذا القطاع (Sector Red Flags):
                </span>
                <ul className="space-y-1 text-muted-foreground">
                  {selectedSectorForDetail.sectorRedFlags.map((rf, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-destructive font-bold">•</span>
                      <span>{rf}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between gap-3">
              <button
                onClick={() => setSelectedSectorForDetail(null)}
                className="px-4 py-2.5 rounded-xl bg-secondary hover:bg-secondary/80 text-foreground text-xs font-bold transition-all border border-border"
              >
                إغلاق
              </button>

              <Link
                to={selectedSectorForDetail.linkedModule}
                className="px-5 py-2.5 rounded-xl bg-primary text-primary-foreground text-xs font-bold hover:bg-primary/90 transition-all flex items-center gap-2 shadow-xs"
              >
                فتح برامج فحص القطاع
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SmartAuditProfessionalLibrarySuite;
