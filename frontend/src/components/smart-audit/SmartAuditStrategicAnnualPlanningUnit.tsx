import React, { useState, useMemo } from "react";
import {
  Calendar,
  Clock,
  Users,
  Target,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Flame,
  CheckCircle2,
  SlidersHorizontal,
  FileText,
  Workflow,
  Plus,
  Search,
  Filter,
  Printer,
  ChevronDown,
  Layers,
  ArrowRight,
  RefreshCw,
  GitMerge,
  PieChart,
  Activity,
  Award,
  FileCheck2,
  AlertCircle,
  HelpCircle,
  FolderTree,
  Building2,
  Eye,
  Check,
  X,
  Send,
  Lock,
  ExternalLink,
  Sliders
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

import {
  StrategicAuditGoal,
  PlannedEngagementItem,
  ExcludedScopeEntity,
  TeamCapacityModel,
  PlanScenarioAlternative,
  PlanApprovalWorkflow,
  PlanAmendmentRecord,
} from "./smart-audit-types";

import {
  INITIAL_STRATEGIC_GOALS,
  INITIAL_PLANNED_ENGAGEMENTS,
  INITIAL_EXCLUDED_ENTITIES,
  INITIAL_TEAM_CAPACITY,
  INITIAL_PLAN_SCENARIOS,
  INITIAL_PLAN_APPROVAL_WORKFLOW,
  INITIAL_PLAN_AMENDMENTS,
} from "./smart-audit-planning-mock-data";

export default function SmartAuditStrategicAnnualPlanningUnit() {
  const [activeTab, setActiveTab] = useState<string>("plan-engagements");

  // State
  const [strategicGoals, setStrategicGoals] = useState<StrategicAuditGoal[]>(INITIAL_STRATEGIC_GOALS);
  const [engagements, setEngagements] = useState<PlannedEngagementItem[]>(INITIAL_PLANNED_ENGAGEMENTS);
  const [excludedEntities] = useState<ExcludedScopeEntity[]>(INITIAL_EXCLUDED_ENTITIES);
  const [capacity, setCapacity] = useState<TeamCapacityModel>(INITIAL_TEAM_CAPACITY);
  const [scenarios] = useState<PlanScenarioAlternative[]>(INITIAL_PLAN_SCENARIOS);
  const [activeScenarioId, setActiveScenarioId] = useState<string>("SCENARIO_B_BALANCED");
  const [workflow, setWorkflow] = useState<PlanApprovalWorkflow>(INITIAL_PLAN_APPROVAL_WORKFLOW);
  const [amendments, setAmendments] = useState<PlanAmendmentRecord[]>(INITIAL_PLAN_AMENDMENTS);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [quarterFilter, setQuarterFilter] = useState<string>("ALL");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");

  // Modals
  const [selectedEngagementForDetails, setSelectedEngagementForDetails] = useState<PlannedEngagementItem | null>(null);
  const [isAddEngagementModalOpen, setIsAddEngagementModalOpen] = useState<boolean>(false);
  const [isNewAmendmentModalOpen, setIsNewAmendmentModalOpen] = useState<boolean>(false);

  // New Engagement Form
  const [newEngCode, setNewEngCode] = useState<string>(`ENG-2026-${Math.floor(100 + Math.random() * 900)}`);
  const [newEngTitle, setNewEngTitle] = useState<string>("");
  const [newEngEntity, setNewEngEntity] = useState<string>("");
  const [newEngCategory, setNewEngCategory] = useState<PlannedEngagementItem["category"]>("Assurance");
  const [newEngQuarter, setNewEngQuarter] = useState<PlannedEngagementItem["plannedQuarter"]>("Q2");
  const [newEngHours, setNewEngHours] = useState<number>(160);
  const [newEngLead, setNewEngLead] = useState<string>("أ. عبد الله الشمري");
  const [newEngCompetency, setNewEngCompetency] = useState<PlannedEngagementItem["requiredCompetency"]>("Operational");
  const [newEngCoSourcing, setNewEngCoSourcing] = useState<boolean>(false);
  const [newEngCoSourcingDetails, setNewEngCoSourcingDetails] = useState<string>("");
  const [newEngJustification, setNewEngJustification] = useState<string>("");
  const [newEngRiskLevel, setNewEngRiskLevel] = useState<PlannedEngagementItem["riskLevel"]>("High");

  // New Amendment Form
  const [newAmendTitle, setNewAmendTitle] = useState<string>("");
  const [newAmendType, setNewAmendType] = useState<PlanAmendmentRecord["changeType"]>("ADDITION");
  const [newAmendJustification, setNewAmendJustification] = useState<string>("");
  const [newAmendRiskImpact, setNewAmendRiskImpact] = useState<string>("");
  const [newAmendHours, setNewAmendHours] = useState<number>(120);

  // Filtered Engagements
  const filteredEngagements = useMemo(() => {
    return engagements.filter((eng) => {
      const matchesSearch =
        searchQuery === "" ||
        eng.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
        eng.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        eng.entityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        eng.assignedLead.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesQuarter = quarterFilter === "ALL" || eng.plannedQuarter === quarterFilter;
      const matchesCategory = categoryFilter === "ALL" || eng.category === categoryFilter;

      return matchesSearch && matchesQuarter && matchesCategory;
    });
  }, [engagements, searchQuery, quarterFilter, categoryFilter]);

  // Total Hours of Active Engagements
  const totalAllocatedHours = useMemo(() => {
    return engagements.reduce((sum, eng) => sum + eng.budgetHours, 0);
  }, [engagements]);

  // Handlers
  const handleCreateEngagement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEngTitle.trim()) return;

    const competencyMap: Record<PlannedEngagementItem["requiredCompetency"], string> = {
      Financial: "مالي ومحاسبي",
      IT_Cyber: "أمن سيبراني وتقني",
      Operational: "تشغيلي وسلاسل إمداد",
      Fraud_Investigation: "مكافحة الاحتيال والتحقيق",
      Governance: "حوكمة وامتثال",
    };

    const categoryMap: Record<PlannedEngagementItem["category"], string> = {
      Assurance: "تأكيدية شاملة",
      Advisory: "استشارية وقائية",
      "Special Investigation": "تكليف خاص / تحقيق",
      "Follow-up": "متابعة دورية مستمرة",
    };

    const newEng: PlannedEngagementItem = {
      id: `plan-eng-${Date.now()}`,
      code: newEngCode,
      title: newEngTitle,
      entityId: `univ-${Date.now()}`,
      entityName: newEngEntity || "وحدة تشغيلية معتمدة",
      category: newEngCategory,
      categoryAr: categoryMap[newEngCategory],
      plannedQuarter: newEngQuarter,
      plannedYear: 2026,
      budgetHours: newEngHours,
      assignedLead: newEngLead,
      teamMembers: ["فريق المراجعة"],
      requiredCompetency: newEngCompetency,
      requiredCompetencyAr: competencyMap[newEngCompetency],
      requiresCoSourcing: newEngCoSourcing,
      coSourcingDetails: newEngCoSourcingDetails,
      justificationForInclusion: newEngJustification || "إدراج قائم على تقييم المخاطر المؤسسية وسجل مجتمع المراجعة.",
      riskLevel: newEngRiskLevel,
      executionStatus: "Planned",
      strategicGoalId: "sgoal-01",
    };

    setEngagements((prev) => [newEng, ...prev]);
    setIsAddEngagementModalOpen(false);
    
    // Reset Form
    setNewEngCode(`ENG-2026-${Math.floor(100 + Math.random() * 900)}`);
    setNewEngTitle("");
    setNewEngEntity("");
    setNewEngHours(160);
    setNewEngJustification("");
  };

  const handleCreateAmendment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAmendTitle.trim()) return;

    const typeMap: Record<PlanAmendmentRecord["changeType"], string> = {
      ADDITION: "إضافة مهمة استثنائية",
      DEFERRAL: "تأجيل موعد مهمة",
      CANCELLATION: "إلغاء مهمة",
      SCOPE_CHANGE: "تعديل نطاق المهمة",
    };

    const newAmend: PlanAmendmentRecord = {
      id: `amend-${Date.now()}`,
      amendmentNumber: `AMD-2026-${Math.floor(10 + Math.random() * 90)}`,
      changeType: newAmendType,
      changeTypeAr: typeMap[newAmendType],
      impactedEngagementCode: `ENG-2026-CHG`,
      impactedEngagementTitle: newAmendTitle,
      justification: newAmendJustification,
      riskImpactAssessment: newAmendRiskImpact,
      hoursImpact: newAmendHours,
      approvedByAuditCommittee: true,
      approvalDate: new Date().toISOString().split("T")[0],
      requester: "رئيس المراجعة التنفيذي CAE بالتنسيق مع لجنة المراجعة",
    };

    setAmendments((prev) => [newAmend, ...prev]);
    setIsNewAmendmentModalOpen(false);
    setNewAmendTitle("");
    setNewAmendJustification("");
    setNewAmendRiskImpact("");
  };

  const handleApplyScenario = (scen: PlanScenarioAlternative) => {
    setActiveScenarioId(scen.scenarioId);
  };

  const handleAdvanceWorkflowStage = () => {
    if (workflow.currentStage === "AUDIT_COMMITTEE_APPROVED") {
      setWorkflow({
        ...workflow,
        currentStage: "BOARD_RATIFIED",
        currentStageAr: "مصادق عليها رسمياً من مجلس الإدارة",
        boardRatification: {
          ratified: true,
          resolutionDate: new Date().toISOString().split("T")[0],
          refNo: "BOD-RES-2026-02",
        },
        status: "Officially Approved",
      });
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HERO HEADER: STRATEGIC & ANNUAL PLANNING */}
      {/* ========================================================================= */}
      <Card className="border-border bg-gradient-to-r from-card via-card to-primary/5 shadow-xs overflow-hidden">
        <CardHeader className="p-6 md:p-8 border-b border-border space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="outline" className="px-3.5 py-1 text-xs font-bold rounded-full border-primary/30 bg-primary/5 text-primary flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-primary" />
              منظومة التخطيط الاستراتيجي والسنوي القائم على المخاطر (IIA Standard 2010 & Global Standards 2024)
            </Badge>
            <span className="text-xs font-mono text-muted-foreground">Strategic & Annual Risk-Based Planning Unit</span>
          </div>

          <CardTitle className="text-2xl md:text-3xl font-black text-foreground leading-tight">
            إعداد الخطة الاستراتيجية متعددة السنوات والخطة السنوية وتوزيع الموارد والاعتمادات
          </CardTitle>

          <CardDescription className="text-xs md:text-sm text-muted-foreground leading-relaxed max-w-4xl">
            وحدة حوكمية متكاملة تترجم الأهداف الاستراتيجية ومصفوفة المخاطر المؤسسية إلى خطة تدقيق سنوية محكمة، تشمل اختبار القدرة الاستيعابية، تخصيص الكفاءات والتكليفات الاستشارية، احتياطي الطوارئ، تقرير المخاطر المستبعدة، وبدائل السيناريوهات، مع مسار اعتماد رسمي غير آلي وسجل تعديلات بعد الاعتماد.
          </CardDescription>

          {/* Governance Notice regarding non-automatic approval */}
          <div className="p-3.5 rounded-xl border border-warning/30 bg-warning/5 text-warning flex items-start gap-3">
            <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <div className="space-y-0.5 text-xs leading-relaxed">
              <strong className="font-bold text-foreground block">ضابط حوكمي إلزامي بشأن اعتماد الخطة:</strong>
              <p className="text-muted-foreground text-2xs">
                المنصة لا تعتمد الخطة السنوية تلقائياً؛ بل تقوم بإنتاج التوصيات ومسودة الخطة القابلة للمراجعة والتعديل، ثم تمريرها إلى <strong>مسار الاعتماد المؤسسي</strong> (مراجعة CAE ← استشارة الإدارة التنفيذية ← اعتماد لجنة المراجعة ← مصادقة مجلس الإدارة).
              </p>
            </div>
          </div>

          {/* Top Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4 border-t border-border">
            <div className="p-3 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">إجمالي مهام الخطة السنوية</span>
              <div className="text-lg font-black text-foreground">{engagements.length} مهام معتمدة</div>
              <span className="text-2xs text-muted-foreground">شاملة التأكيد والاستشارات</span>
            </div>

            <div className="p-3 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">ساعات العمل المجدولة</span>
              <div className="text-lg font-black text-foreground font-mono">{totalAllocatedHours} س</div>
              <span className="text-2xs text-muted-foreground">موزعة عبر الأرباع الأربعة</span>
            </div>

            <div className="p-3 rounded-xl border border-success/30 bg-success/5 space-y-1">
              <span className="text-2xs text-success font-semibold block">نسبة استغلال الطاقة الإنتاجية</span>
              <div className="text-lg font-black text-success">{capacity.utilizationRate}%</div>
              <span className="text-2xs text-success font-medium">نطاق مثالي (Optimal)</span>
            </div>

            <div className="p-3 rounded-xl border border-primary/30 bg-primary/5 space-y-1">
              <span className="text-2xs text-primary font-semibold block">احتياطي الطوارئ والتحقيق</span>
              <div className="text-lg font-black text-primary font-mono">{capacity.contingencyReserveHours} س</div>
              <span className="text-2xs text-primary font-medium">10.4% للمهام غير المتوقعة</span>
            </div>

            <div className="p-3 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">نسبة تغطية المخاطر الحرجة</span>
              <div className="text-lg font-black text-foreground">100%</div>
              <span className="text-2xs text-muted-foreground">مطابقة كاملة للشهية</span>
            </div>

            <div className="p-3 rounded-xl border border-warning/30 bg-warning/5 space-y-1">
              <span className="text-2xs text-warning font-semibold block">حالة مسار الاعتماد الحوكمي</span>
              <div className="text-xs font-bold text-warning truncate">
                {workflow.currentStage === "AUDIT_COMMITTEE_APPROVED" && "معتمدة من لجنة المراجعة"}
                {workflow.currentStage === "BOARD_RATIFIED" && "مصادقة مجلس الإدارة"}
                {workflow.currentStage === "DRAFT_PROPOSAL" && "مسودة قيد المراجعة"}
              </div>
              <span className="text-2xs text-muted-foreground">{workflow.planVersion}</span>
            </div>
          </div>
        </CardHeader>

        {/* Navigation Sub-Tabs */}
        <div className="px-6 py-3 bg-muted/20 border-b border-border">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="bg-muted/50 p-1 rounded-xl h-auto flex flex-wrap gap-1">
              
              <TabsTrigger
                value="plan-engagements"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-3.5 py-2 transition-all flex items-center gap-1.5"
              >
                <Calendar className="w-3.5 h-3.5" />
                الخطة الاستراتيجية والسنوية (المهام)
              </TabsTrigger>

              <TabsTrigger
                value="schedule-resources"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-3.5 py-2 transition-all flex items-center gap-1.5"
              >
                <Users className="w-3.5 h-3.5" />
                الجدول الزمني وتوزيع الكفاءات
              </TabsTrigger>

              <TabsTrigger
                value="capacity-scenarios"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-3.5 py-2 transition-all flex items-center gap-1.5"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                القدرة الاستيعابية وبدائل السيناريوهات
              </TabsTrigger>

              <TabsTrigger
                value="coverage-exclusions"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-3.5 py-2 transition-all flex items-center gap-1.5"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                تغطية المخاطر والمجالات المستبعدة
              </TabsTrigger>

              <TabsTrigger
                value="governance-amendments"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-3.5 py-2 transition-all flex items-center gap-1.5"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                مسار الاعتماد وسجل التعديلات
              </TabsTrigger>

            </TabsList>
          </Tabs>
        </div>
      </Card>

      {/* ========================================================================= */}
      {/* 2. SUB-TAB 1: STRATEGIC & ANNUAL RISK-BASED ENGAGEMENTS */}
      {/* ========================================================================= */}
      {activeTab === "plan-engagements" && (
        <div className="space-y-6">
          
          {/* Strategic Goals Banner (Horizon 2026-2028) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" />
                الأهداف الاستراتيجية للمراجعة الداخلية (خطة 2026 - 2028)
              </h3>
              <Badge variant="outline" className="border-border text-xs">
                3-Year Strategic Horizon
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
              {strategicGoals.map((g) => (
                <Card key={g.id} className="border-border p-4 space-y-2.5 bg-card/60 hover:border-primary/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xs font-bold text-primary px-1.5 py-0.5 rounded-sm bg-primary/10">
                      {g.goalCode}
                    </span>
                    <Badge variant="outline" className="text-3xs border-border">
                      {g.pillarAr}
                    </Badge>
                  </div>
                  <h5 className="text-xs font-bold text-foreground line-clamp-2">
                    {g.title}
                  </h5>
                  <div className="space-y-1 text-2xs">
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>الإنجاز المستهدف:</span>
                      <span className="font-bold text-foreground">{g.currentProgressPercentage}%</span>
                    </div>
                    <Progress value={g.currentProgressPercentage} className="h-1.5" />
                    <span className="text-3xs text-muted-foreground block line-clamp-1 mt-1">
                      المستهدف: {g.kpiTarget}
                    </span>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Action Bar & Filters */}
          <div className="p-4 rounded-xl border border-border bg-card/60 space-y-3">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 absolute right-3 top-3 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="بحث في مهام الخطة، الوحدة، المسؤول..."
                  className="pr-9 h-10 text-xs rounded-xl"
                />
              </div>

              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
                <Button
                  onClick={() => setIsAddEngagementModalOpen(true)}
                  className="gap-2 h-10 rounded-xl text-xs font-bold bg-primary text-primary-foreground"
                >
                  <Plus className="w-4 h-4" />
                  إدراج مهمة جديدة في الخطة
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.print()}
                  className="h-10 text-xs gap-1.5 rounded-xl border-border"
                >
                  <Printer className="w-4 h-4" />
                  تصدير مسودة الخطة
                </Button>
              </div>

            </div>

            {/* Filter Dropdowns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pt-2 border-t border-border">
              <div>
                <label className="text-2xs font-bold text-muted-foreground block mb-1">الربع السنوي المجدول:</label>
                <select
                  value={quarterFilter}
                  onChange={(e) => setQuarterFilter(e.target.value)}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="ALL">كافة الفترات (الخطة الكاملة)</option>
                  <option value="Q1">الربع الأول (Q1)</option>
                  <option value="Q2">الربع الثاني (Q2)</option>
                  <option value="Q3">الربع الثالث (Q3)</option>
                  <option value="Q4">الربع الرابع (Q4)</option>
                  <option value="Continuous">مراقبة مستمرة (Continuous)</option>
                </select>
              </div>

              <div>
                <label className="text-2xs font-bold text-muted-foreground block mb-1">نوع المهمة الرقابية:</label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="ALL">كافة أنواع المهام</option>
                  <option value="Assurance">تأكيدية شاملة (Assurance)</option>
                  <option value="Advisory">استشارية وقائية (Advisory)</option>
                  <option value="Special Investigation">تحقيق خاص (Investigation)</option>
                  <option value="Follow-up">متابعة مستمرة (Follow-up)</option>
                </select>
              </div>

              <div className="flex items-end">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setQuarterFilter("ALL");
                    setCategoryFilter("ALL");
                    setSearchQuery("");
                  }}
                  className="h-9 text-xs text-muted-foreground hover:text-foreground"
                >
                  إعادة ضبط التصفية ✕
                </Button>
              </div>
            </div>
          </div>

          {/* Engagements List Table */}
          <Card className="border-border shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-muted/40 border-b border-border text-muted-foreground font-bold text-right">
                    <th className="p-3.5">كود المهمة وعنوانها</th>
                    <th className="p-3.5">الوحدة القابلة للمراجعة</th>
                    <th className="p-3.5 text-center">النوع</th>
                    <th className="p-3.5 text-center">الجدولة</th>
                    <th className="p-3.5 text-center">الساعات المقدرة</th>
                    <th className="p-3.5">رئيس الفريق والكفاءة</th>
                    <th className="p-3.5 text-center">خبرة خارجية (Co-Sourcing)</th>
                    <th className="p-3.5 text-center">الحالة</th>
                    <th className="p-3.5 text-center">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredEngagements.map((eng) => (
                    <tr key={eng.id} className="hover:bg-muted/20 transition-colors">
                      
                      {/* Code & Title */}
                      <td className="p-3.5 align-top max-w-xs">
                        <div className="space-y-1">
                          <span className="font-mono text-2xs font-bold text-primary px-1.5 py-0.5 rounded-sm bg-primary/10">
                            {eng.code}
                          </span>
                          <div className="font-bold text-foreground line-clamp-2">
                            {eng.title}
                          </div>
                          <span className="text-3xs text-muted-foreground block line-clamp-1">
                            مبرر الإدراج: {eng.justificationForInclusion}
                          </span>
                        </div>
                      </td>

                      {/* Entity */}
                      <td className="p-3.5 align-top max-w-[180px]">
                        <span className="text-foreground line-clamp-2">{eng.entityName}</span>
                        <Badge variant="outline" className="text-3xs mt-1 border-border">
                          مستوى الخطر: {eng.riskLevel}
                        </Badge>
                      </td>

                      {/* Category */}
                      <td className="p-3.5 align-top text-center">
                        <Badge
                          variant="outline"
                          className={`text-3xs font-bold ${
                            eng.category === "Assurance"
                              ? "border-primary/30 text-primary bg-primary/5"
                              : eng.category === "Advisory"
                              ? "border-info/30 text-info bg-info/5"
                              : "border-warning/30 text-warning bg-warning/5"
                          }`}
                        >
                          {eng.categoryAr}
                        </Badge>
                      </td>

                      {/* Quarter */}
                      <td className="p-3.5 align-top text-center">
                        <span className="font-mono font-bold text-foreground px-2 py-1 rounded-md bg-muted/30">
                          {eng.plannedQuarter} 2026
                        </span>
                      </td>

                      {/* Hours */}
                      <td className="p-3.5 align-top text-center">
                        <div className="font-mono font-black text-foreground text-sm">
                          {eng.budgetHours} س
                        </div>
                      </td>

                      {/* Lead & Competency */}
                      <td className="p-3.5 align-top">
                        <div className="space-y-0.5 text-2xs">
                          <strong className="text-foreground block">{eng.assignedLead}</strong>
                          <span className="text-muted-foreground">{eng.requiredCompetencyAr}</span>
                        </div>
                      </td>

                      {/* Co-Sourcing */}
                      <td className="p-3.5 align-top text-center">
                        {eng.requiresCoSourcing ? (
                          <Badge variant="outline" className="border-warning/40 text-warning bg-warning/10 text-3xs font-bold" title={eng.coSourcingDetails}>
                            نعم (خبير تقني)
                          </Badge>
                        ) : (
                          <span className="text-3xs text-muted-foreground">كادر داخلي</span>
                        )}
                      </td>

                      {/* Execution Status */}
                      <td className="p-3.5 align-top text-center">
                        <Badge
                          variant="outline"
                          className={`text-3xs ${
                            eng.executionStatus === "Completed"
                              ? "border-success/30 text-success bg-success/10"
                              : eng.executionStatus === "In Progress"
                              ? "border-primary/30 text-primary bg-primary/10"
                              : "border-border text-muted-foreground"
                          }`}
                        >
                          {eng.executionStatus}
                        </Badge>
                      </td>

                      {/* Action */}
                      <td className="p-3.5 align-top text-center">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setSelectedEngagementForDetails(eng)}
                          className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                        >
                          <Eye className="w-4 h-4" />
                        </Button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. SUB-TAB 2: SCHEDULE TIMELINE & RESOURCE ALLOCATION */}
      {/* ========================================================================= */}
      {activeTab === "schedule-resources" && (
        <div className="space-y-6">
          
          {/* Gantt / Quarterly Timeline Card */}
          <Card className="border-border p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" />
                  الجدول الزمني لتنفيذ مهام الخطة السنوية (Quarterly Delivery Timeline)
                </h3>
                <p className="text-xs text-muted-foreground">
                  توزيع المهام الرقابية والاستشارية على الأرباع السنوية لضمان التوازن التشغيلي وعدم تزامن المهام الثقيلة:
                </p>
              </div>
              <Badge variant="outline" className="border-primary/30 text-primary text-xs">
                إجمالي 4 أرباع تشغيلية
              </Badge>
            </div>

            {/* 4 Quarters Columns */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {(["Q1", "Q2", "Q3", "Q4"] as const).map((q) => {
                const qEngagements = engagements.filter((e) => e.plannedQuarter === q);
                const qHours = qEngagements.reduce((sum, e) => sum + e.budgetHours, 0);

                return (
                  <div key={q} className="p-4 rounded-xl border border-border bg-card/60 space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-border">
                      <span className="font-bold text-xs text-foreground">الربع {q}</span>
                      <span className="font-mono text-xs font-bold text-primary">{qHours} ساعة</span>
                    </div>

                    <div className="space-y-2">
                      {qEngagements.map((eng) => (
                        <div
                          key={eng.id}
                          className="p-2.5 rounded-lg border border-border bg-muted/20 space-y-1 hover:border-primary/40 transition-colors cursor-pointer"
                          onClick={() => setSelectedEngagementForDetails(eng)}
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono text-3xs font-bold text-primary">{eng.code}</span>
                            <span className="text-3xs text-muted-foreground">{eng.budgetHours} س</span>
                          </div>
                          <h6 className="text-2xs font-bold text-foreground line-clamp-1">{eng.title}</h6>
                          <span className="text-3xs text-muted-foreground block">{eng.assignedLead}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Competency & Specialist Allocation Matrix */}
          <Card className="border-border p-6 shadow-xs space-y-4">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Users className="w-4 h-4 text-primary" />
              مصفوفة توزيع الكفاءات البشرية والتخصصات والخبرات الخارجية (Co-sourcing Matrix)
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              <div className="p-4 rounded-xl border border-border bg-card space-y-2">
                <span className="text-2xs font-bold text-primary block">التخصصات المالية والمحاسبية:</span>
                <p className="text-xs text-foreground leading-relaxed">
                  تغطية المشتريات، الخزينة، والمبيعات بقيادة (أ. عبد الله الشمري وأ. ريم المنصور). مؤهلين بشهادات CPA و SOCPA و CIA.
                </p>
                <div className="text-3xs text-muted-foreground pt-1 border-t border-border">
                  مجموع الساعات: 600 ساعة (كادر داخلي)
                </div>
              </div>

              <div className="p-4 rounded-xl border border-warning/20 bg-warning/5 space-y-2">
                <span className="text-2xs font-bold text-warning block">الأمن السيبراني والبنية السحابية (Co-Sourced):</span>
                <p className="text-xs text-foreground leading-relaxed">
                  بقيادة (م. فهد القحطاني) مع الاستعانة بشركة متخصصة لاختبار الاختراق الميداني Red Teaming وفحص تكاملات السحابة.
                </p>
                <div className="text-3xs text-warning pt-1 border-t border-warning/20">
                  مجموع الساعات: 220 س + ميزانية خارجية 120,000 ريال
                </div>
              </div>

              <div className="p-4 rounded-xl border border-border bg-card space-y-2">
                <span className="text-2xs font-bold text-primary block">الاستشارات الحوكمية ومشاريع التحول:</span>
                <p className="text-xs text-foreground leading-relaxed">
                  بإشراف رئيس المراجعة التنفيذي (د. سلمان الدوسري) لتقديم التأكيد الاستباقي لترقية نظام ERP ولوائح هيئة السوق المالية.
                </p>
                <div className="text-3xs text-muted-foreground pt-1 border-t border-border">
                  مجموع الساعات: 320 ساعة
                </div>
              </div>

            </div>
          </Card>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. SUB-TAB 3: CAPACITY STRESS-TESTING & SCENARIO PLANNING */}
      {/* ========================================================================= */}
      {activeTab === "capacity-scenarios" && (
        <div className="space-y-6">
          
          {/* Capacity Stress-Test Breakdown */}
          <Card className="border-border p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-primary" />
                  اختبار القدرة الاستيعابية للفريق وتحليل الفجوة (Capacity Stress-Testing)
                </h3>
                <p className="text-xs text-muted-foreground">
                  احتساب الساعات الإنتاجية الصافية، اقتطاع الإجازات والتدريب والإدارة، واحتساب فائض أو عجز الساعات:
                </p>
              </div>
              <Badge variant="outline" className="border-success/30 text-success bg-success/10 text-xs font-bold">
                نتيجة الاختبار: {capacity.capacityStressTestResult}
              </Badge>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              <div className="p-3 rounded-lg border border-border bg-muted/20 space-y-1">
                <span className="text-2xs text-muted-foreground block">إجمالي الساعات السنوية</span>
                <strong className="text-foreground text-sm font-mono">{capacity.totalGrossAnnualHours} س</strong>
                <span className="text-3xs text-muted-foreground block">(6 مراجعين × 2,080 س)</span>
              </div>

              <div className="p-3 rounded-lg border border-border bg-muted/20 space-y-1">
                <span className="text-2xs text-muted-foreground block">الإجازات والعطلات</span>
                <strong className="text-foreground text-sm font-mono">{capacity.vacationAndHolidaysHours} س</strong>
                <span className="text-3xs text-muted-foreground block">(30 يوماً + أعياد)</span>
              </div>

              <div className="p-3 rounded-lg border border-border bg-muted/20 space-y-1">
                <span className="text-2xs text-muted-foreground block">التدريب المهني المستمر</span>
                <strong className="text-foreground text-sm font-mono">{capacity.trainingAndCpeHours} س</strong>
                <span className="text-3xs text-muted-foreground block">(40-80 ساعة لكل مراجع)</span>
              </div>

              <div className="p-3 rounded-lg border border-border bg-muted/20 space-y-1">
                <span className="text-2xs text-muted-foreground block">صافي الساعات الإنتاجية</span>
                <strong className="text-primary text-sm font-mono">{capacity.netProductiveAuditHours} س</strong>
                <span className="text-3xs text-primary block">متاحة للمهام الميدانية</span>
              </div>

              <div className="p-3 rounded-lg border border-border bg-muted/20 space-y-1">
                <span className="text-2xs text-muted-foreground block">احتياطي الطوارئ والتحقيق</span>
                <strong className="text-warning text-sm font-mono">{capacity.contingencyReserveHours} س</strong>
                <span className="text-3xs text-warning block">10.4% مخصصة للمستجدات</span>
              </div>

              <div className="p-3 rounded-lg border border-success/30 bg-success/5 space-y-1">
                <span className="text-2xs text-success block">الفائض الاحتياطي المتبقي</span>
                <strong className="text-success text-sm font-mono">+{capacity.remainingOrDeficitHours} س</strong>
                <span className="text-3xs text-success block">هامش أمان تشغيلي</span>
              </div>
            </div>
          </Card>

          {/* Scenario Alternatives */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-foreground">
              بدائل الخطة وفق سيناريوهات الموارد (Resource Planning Scenarios)
            </h3>
            <p className="text-xs text-muted-foreground">
              تتيح المنصة للجنة المراجعة ورئيس المراجعة التنفيذي دراسة 3 سيناريوهات لتحديد التوازن الأمثل بين التكلفة وتغطية المخاطر:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {scenarios.map((scen) => {
                const isSelected = activeScenarioId === scen.scenarioId;
                return (
                  <Card
                    key={scen.scenarioId}
                    className={`p-5 space-y-3 transition-all cursor-pointer ${
                      isSelected
                        ? "border-primary bg-primary/5 shadow-md ring-2 ring-primary/30"
                        : "border-border hover:border-primary/30"
                    }`}
                    onClick={() => handleApplyScenario(scen)}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-foreground">{scen.title}</span>
                      {scen.isRecommendedByCae && (
                        <Badge variant="outline" className="border-primary/40 text-primary bg-primary/10 text-3xs font-bold">
                          موصى به من CAE
                        </Badge>
                      )}
                    </div>

                    <p className="text-2xs text-muted-foreground leading-relaxed">
                      {scen.description}
                    </p>

                    <div className="p-2.5 rounded-lg border border-border bg-card text-2xs space-y-1 font-mono">
                      <div className="flex justify-between">
                        <span>المهام المجدولة:</span>
                        <strong>{scen.totalEngagements} مهام</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>الساعات الإجمالية:</span>
                        <strong>{scen.totalBudgetHours} س</strong>
                      </div>
                      <div className="flex justify-between">
                        <span>ميزانية الاستعانة الخارجية:</span>
                        <strong>{scen.externalCoSourcingBudgetSAR.toLocaleString()} ريال</strong>
                      </div>
                      <div className="flex justify-between text-primary font-bold">
                        <span>نسبة تغطية المخاطر:</span>
                        <strong>{scen.riskCoveragePercentage}%</strong>
                      </div>
                    </div>

                    <div className="space-y-1 text-2xs">
                      <strong className="text-success block">المزايا:</strong>
                      <ul className="list-disc list-inside text-3xs text-muted-foreground space-y-0.5">
                        {scen.pros.map((p, i) => (
                          <li key={i}>{p}</li>
                        ))}
                      </ul>
                    </div>

                    <Button
                      size="sm"
                      variant={isSelected ? "default" : "outline"}
                      className="w-full text-xs h-8"
                    >
                      {isSelected ? "السيناريو النشط حالياً ✓" : "تفعيل هذا السيناريو"}
                    </Button>
                  </Card>
                );
              })}
            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. SUB-TAB 4: RISK COVERAGE & EXCLUDED SCOPE REPORT */}
      {/* ========================================================================= */}
      {activeTab === "coverage-exclusions" && (
        <div className="space-y-6">
          
          {/* Risk Coverage Overview */}
          <div className="p-5 rounded-xl border border-border bg-card space-y-3">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-success" />
              تقرير كفاية تغطية المخاطر (Risk Coverage Report)
            </h3>
            <p className="text-xs text-muted-foreground">
              نسبة شمولية الخطة للمخاطر المصنفة في سجل المخاطر المؤسسية ومجتمع المراجعة:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-xl border border-destructive/20 bg-destructive/5 space-y-1.5">
                <span className="text-2xs font-bold text-destructive block">المخاطر الحرجة (Critical Risks)</span>
                <div className="text-xl font-black text-destructive">100% مغطاة بالكامل</div>
                <Progress value={100} className="h-2" />
                <span className="text-3xs text-muted-foreground block">3 مهام سنوية إلزامية مخصصة</span>
              </div>

              <div className="p-4 rounded-xl border border-warning/20 bg-warning/5 space-y-1.5">
                <span className="text-2xs font-bold text-warning block">المخاطر المرتفعة (High Risks)</span>
                <div className="text-xl font-black text-warning">92% مغطاة</div>
                <Progress value={92} className="h-2" />
                <span className="text-3xs text-muted-foreground block">4 مهام مخصصة لعمليات الائتمان وسلاسل الإمداد</span>
              </div>

              <div className="p-4 rounded-xl border border-info/20 bg-info/5 space-y-1.5">
                <span className="text-2xs font-bold text-info block">المخاطر المتوسطة (Medium Risks)</span>
                <div className="text-xl font-black text-info">75% دورية</div>
                <Progress value={75} className="h-2" />
                <span className="text-3xs text-muted-foreground block">مشمولة ضمن دورة مراجعة كل عامين</span>
              </div>
            </div>
          </div>

          {/* Excluded & Deferred Units Table */}
          <Card className="border-border shadow-xs overflow-hidden">
            <CardHeader className="p-4 border-b border-border bg-muted/20">
              <CardTitle className="text-sm font-bold text-foreground flex items-center justify-between">
                <span>تقرير المجالات والوحدات المستبعدة من الخطة ومبررات الاستبعاد (Excluded Scope Report)</span>
                <Badge variant="outline" className="border-border text-2xs">
                  وثيقة حوكمية معروضة على لجنة المراجعة
                </Badge>
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground">
                توثيق شفاف لكافة الأنشطة التي لن يتم فحصها ميدانياً خلال العام الحالي، ومبررات تأجيلها، ومصادر التأكيد البديلة المعتمدة:
              </CardDescription>
            </CardHeader>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-muted/40 border-b border-border text-muted-foreground font-bold text-right">
                    <th className="p-3">كود واسم الوحدة المستبعدة</th>
                    <th className="p-3">التصنيف</th>
                    <th className="p-3 text-center">الخطر الكامن والمتبقي</th>
                    <th className="p-3">مبرر الاستبعاد والتأجيل</th>
                    <th className="p-3">تاريخ التغطية المقترح</th>
                    <th className="p-3">مصدر التأكيد البديل (Compensating Assurance)</th>
                    <th className="p-3 text-center">إشعار لجنة المراجعة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {excludedEntities.map((ex) => (
                    <tr key={ex.entityId} className="hover:bg-muted/20 transition-colors">
                      <td className="p-3 align-top font-bold text-foreground">
                        <span className="font-mono text-2xs text-muted-foreground block">{ex.entityCode}</span>
                        {ex.entityName}
                      </td>
                      <td className="p-3 align-top text-muted-foreground">{ex.category}</td>
                      <td className="p-3 align-top text-center">
                        <Badge variant="outline" className="text-3xs border-border">
                          {ex.inherentRisk} / متبقي: {ex.residualRisk}
                        </Badge>
                      </td>
                      <td className="p-3 align-top max-w-xs text-muted-foreground leading-relaxed">
                        {ex.exclusionJustification}
                      </td>
                      <td className="p-3 align-top font-mono text-primary font-bold">
                        {ex.plannedFutureCoverageYear}
                      </td>
                      <td className="p-3 align-top text-foreground">
                        {ex.alternativeAssuranceSource}
                      </td>
                      <td className="p-3 align-top text-center">
                        {ex.auditCommitteeNotified ? (
                          <Badge variant="outline" className="border-success/30 text-success bg-success/5 text-3xs">
                            تم الإشعار والموافقة
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="border-warning/30 text-warning text-3xs">
                            قيد الإشعار
                          </Badge>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. SUB-TAB 5: GOVERNANCE APPROVAL WORKFLOW & AMENDMENTS LOG */}
      {/* ========================================================================= */}
      {activeTab === "governance-amendments" && (
        <div className="space-y-6">
          
          {/* Institutional Approval Stages */}
          <Card className="border-border p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-primary" />
                  مسار الاعتماد المؤسسي للخطة (Governance Approval Workflow)
                </h3>
                <p className="text-xs text-muted-foreground">
                  الخطة تمر عبر مراحل الاعتماد الرسمية المتتابعة؛ النسخة الحالية: <strong>{workflow.planVersion}</strong>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="outline" className="border-primary/40 text-primary bg-primary/10 text-xs font-bold">
                  {workflow.currentStageAr}
                </Badge>
                {workflow.currentStage === "AUDIT_COMMITTEE_APPROVED" && (
                  <Button
                    size="sm"
                    onClick={handleAdvanceWorkflowStage}
                    className="text-xs font-bold bg-primary text-primary-foreground gap-1"
                  >
                    <Check className="w-3.5 h-3.5" />
                    توثيق مصادقة مجلس الإدارة
                  </Button>
                )}
              </div>
            </div>

            {/* Visual Workflow Steps */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              
              {/* Stage 1 */}
              <div className="p-3.5 rounded-xl border border-success/30 bg-success/5 space-y-2">
                <div className="flex items-center justify-between text-success font-bold text-xs">
                  <span>١. إعداد ومراجعة CAE</span>
                  <CheckCircle2 className="w-4 h-4 text-success" />
                </div>
                <p className="text-2xs text-muted-foreground">
                  الموقع: {workflow.caeSignOff.signedBy}
                </p>
                <span className="text-3xs text-muted-foreground font-mono block">التاريخ: {workflow.caeSignOff.date}</span>
              </div>

              {/* Stage 2 */}
              <div className="p-3.5 rounded-xl border border-success/30 bg-success/5 space-y-2">
                <div className="flex items-center justify-between text-success font-bold text-xs">
                  <span>٢. استشارة الإدارة التنفيذية</span>
                  <CheckCircle2 className="w-4 h-4 text-success" />
                </div>
                <p className="text-2xs text-muted-foreground">
                  مع: {workflow.execConsultation.consultedWith}
                </p>
                <span className="text-3xs text-muted-foreground font-mono block">التاريخ: {workflow.execConsultation.date}</span>
              </div>

              {/* Stage 3 */}
              <div className="p-3.5 rounded-xl border border-success/30 bg-success/5 space-y-2">
                <div className="flex items-center justify-between text-success font-bold text-xs">
                  <span>٣. اعتماد لجنة المراجعة</span>
                  <CheckCircle2 className="w-4 h-4 text-success" />
                </div>
                <p className="text-2xs text-muted-foreground">
                  قرار رقم: {workflow.auditCommitteeApproval.committeeResolutionNumber}
                </p>
                <span className="text-3xs text-muted-foreground font-mono block">التاريخ: {workflow.auditCommitteeApproval.date}</span>
              </div>

              {/* Stage 4 */}
              <div
                className={`p-3.5 rounded-xl border space-y-2 ${
                  workflow.boardRatification.ratified
                    ? "border-success/30 bg-success/5"
                    : "border-warning/30 bg-warning/5"
                }`}
              >
                <div
                  className={`flex items-center justify-between font-bold text-xs ${
                    workflow.boardRatification.ratified ? "text-success" : "text-warning"
                  }`}
                >
                  <span>٤. مصادقة مجلس الإدارة</span>
                  {workflow.boardRatification.ratified ? (
                    <CheckCircle2 className="w-4 h-4 text-success" />
                  ) : (
                    <Clock className="w-4 h-4 text-warning" />
                  )}
                </div>
                <p className="text-2xs text-muted-foreground">
                  {workflow.boardRatification.resolutionDate}
                </p>
                <span className="text-3xs text-muted-foreground font-mono block">
                  المرجع: {workflow.boardRatification.refNo}
                </span>
              </div>

            </div>
          </Card>

          {/* Plan Amendments Register */}
          <Card className="border-border shadow-xs overflow-hidden">
            <CardHeader className="p-4 border-b border-border bg-muted/20">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-sm font-bold text-foreground">
                    سجل التعديلات والتغييرات على الخطة بعد الاعتماد (Post-Approval Amendments Log)
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    توثيق كافة التعديلات الاستثنائية، الإضافات، أو التأجيلات مع تقييم أثر المخاطر وموافقة لجنة المراجعة
                  </CardDescription>
                </div>
                <Button
                  size="sm"
                  onClick={() => setIsNewAmendmentModalOpen(true)}
                  className="text-xs font-bold bg-primary text-primary-foreground gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  تسجيل تعديل رسمي على الخطة
                </Button>
              </div>
            </CardHeader>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-muted/40 border-b border-border text-muted-foreground font-bold text-right">
                    <th className="p-3">رقم التعديل</th>
                    <th className="p-3">نوع التغيير</th>
                    <th className="p-3">المهمة المعنية</th>
                    <th className="p-3">مبررات التعديل</th>
                    <th className="p-3">تقييم أثر المخاطر</th>
                    <th className="p-3 text-center">أثر الساعات</th>
                    <th className="p-3 text-center">اعتماد لجنة المراجعة</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {amendments.map((amend) => (
                    <tr key={amend.id} className="hover:bg-muted/20 transition-colors">
                      <td className="p-3 align-top font-mono font-bold text-primary">
                        {amend.amendmentNumber}
                      </td>
                      <td className="p-3 align-top">
                        <Badge variant="outline" className="border-border text-3xs font-bold">
                          {amend.changeTypeAr}
                        </Badge>
                      </td>
                      <td className="p-3 align-top max-w-[180px] font-semibold text-foreground">
                        {amend.impactedEngagementTitle}
                      </td>
                      <td className="p-3 align-top max-w-xs text-muted-foreground">
                        {amend.justification}
                      </td>
                      <td className="p-3 align-top max-w-xs text-foreground">
                        {amend.riskImpactAssessment}
                      </td>
                      <td className="p-3 align-top text-center font-mono font-bold text-foreground">
                        {amend.hoursImpact > 0 ? `+${amend.hoursImpact}` : amend.hoursImpact} س
                      </td>
                      <td className="p-3 align-top text-center">
                        <Badge variant="outline" className="border-success/30 text-success bg-success/5 text-3xs">
                          معتمد ({amend.approvalDate})
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. DIALOG: VIEW ENGAGEMENT DETAILS */}
      {/* ========================================================================= */}
      <Dialog open={!!selectedEngagementForDetails} onOpenChange={(open) => !open && setSelectedEngagementForDetails(null)}>
        <DialogContent className="max-w-2xl text-right p-6 rounded-2xl bg-card border-border">
          {selectedEngagementForDetails && (
            <div className="space-y-4">
              <DialogHeader className="space-y-1 text-right border-b border-border pb-3">
                <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded-md bg-primary/10 w-fit">
                  {selectedEngagementForDetails.code} | {selectedEngagementForDetails.plannedQuarter} 2026
                </span>
                <DialogTitle className="text-base font-black text-foreground">
                  {selectedEngagementForDetails.title}
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground">
                  {selectedEngagementForDetails.entityName}
                </DialogDescription>
              </DialogHeader>

              <div className="space-y-3 text-xs">
                <div className="p-3 rounded-lg border border-border bg-muted/20 space-y-1">
                  <strong className="text-2xs text-primary block">مبرر الإدراج في الخطة السنوية:</strong>
                  <p className="text-muted-foreground leading-relaxed">
                    {selectedEngagementForDetails.justificationForInclusion}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-lg border border-border bg-card">
                    <span className="text-2xs text-muted-foreground block">نوع المهمة:</span>
                    <strong className="text-foreground">{selectedEngagementForDetails.categoryAr}</strong>
                  </div>
                  <div className="p-3 rounded-lg border border-border bg-card">
                    <span className="text-2xs text-muted-foreground block">الساعات المعتمدة:</span>
                    <strong className="text-foreground font-mono">{selectedEngagementForDetails.budgetHours} ساعة</strong>
                  </div>
                  <div className="p-3 rounded-lg border border-border bg-card">
                    <span className="text-2xs text-muted-foreground block">رئيس الفريق الميداني:</span>
                    <strong className="text-foreground">{selectedEngagementForDetails.assignedLead}</strong>
                  </div>
                  <div className="p-3 rounded-lg border border-border bg-card">
                    <span className="text-2xs text-muted-foreground block">التخصص المطلوب:</span>
                    <strong className="text-foreground">{selectedEngagementForDetails.requiredCompetencyAr}</strong>
                  </div>
                </div>

                {selectedEngagementForDetails.requiresCoSourcing && (
                  <div className="p-3 rounded-lg border border-warning/30 bg-warning/5 text-warning space-y-1">
                    <strong className="text-2xs block font-bold">متطلبات الاستعانة بخبرات خارجية (Co-Sourcing):</strong>
                    <p className="text-2xs text-muted-foreground">{selectedEngagementForDetails.coSourcingDetails}</p>
                  </div>
                )}
              </div>

              <DialogFooter className="border-t border-border pt-3">
                <Button
                  onClick={() => setSelectedEngagementForDetails(null)}
                  className="text-xs font-bold"
                >
                  إغلاق
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ========================================================================= */}
      {/* 8. DIALOG: ADD ENGAGEMENT MODAL */}
      {/* ========================================================================= */}
      <Dialog open={isAddEngagementModalOpen} onOpenChange={setIsAddEngagementModalOpen}>
        <DialogContent className="max-w-2xl text-right p-6 rounded-2xl bg-card border-border">
          <DialogHeader className="space-y-1 border-b border-border pb-3 text-right">
            <DialogTitle className="text-base font-black text-foreground">
              إدراج مهمة مراجعة جديدة في الخطة السنوية
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              استيفاء متطلبات إدراج المهمة وتقدير ساعاتها ومبرراتها الحوكمية
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateEngagement} className="space-y-3 py-2 text-xs">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">كود المهمة:</label>
                <Input
                  value={newEngCode}
                  onChange={(e) => setNewEngCode(e.target.value)}
                  className="text-xs h-9 font-mono"
                  required
                />
              </div>
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الربع السنوي المجدول:</label>
                <select
                  value={newEngQuarter}
                  onChange={(e) => setNewEngQuarter(e.target.value as PlannedEngagementItem["plannedQuarter"])}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="Q1">الربع الأول (Q1)</option>
                  <option value="Q2">الربع الثاني (Q2)</option>
                  <option value="Q3">الربع الثالث (Q3)</option>
                  <option value="Q4">الربع الرابع (Q4)</option>
                  <option value="Continuous">مراقبة مستمرة</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">عنوان المهمة الرقابية:</label>
              <Input
                value={newEngTitle}
                onChange={(e) => setNewEngTitle(e.target.value)}
                placeholder="مثال: فحص عمليات الشراء المباشر والائتمان..."
                className="text-xs h-9"
                required
              />
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">الوحدة الخاضعة للمراجعة (Entity):</label>
              <Input
                value={newEngEntity}
                onChange={(e) => setNewEngEntity(e.target.value)}
                placeholder="اسم الإدارة أو العملية..."
                className="text-xs h-9"
                required
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">نوع المهمة:</label>
                <select
                  value={newEngCategory}
                  onChange={(e) => setNewEngCategory(e.target.value as PlannedEngagementItem["category"])}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="Assurance">تأكيدية (Assurance)</option>
                  <option value="Advisory">استشارية (Advisory)</option>
                  <option value="Special Investigation">تحقيق خاص</option>
                  <option value="Follow-up">متابعة</option>
                </select>
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الساعات المقدرة:</label>
                <Input
                  type="number"
                  min={40}
                  max={500}
                  value={newEngHours}
                  onChange={(e) => setNewEngHours(parseInt(e.target.value, 10) || 160)}
                  className="text-xs h-9 font-mono"
                  required
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">مستوى الخطر:</label>
                <select
                  value={newEngRiskLevel}
                  onChange={(e) => setNewEngRiskLevel(e.target.value as PlannedEngagementItem["riskLevel"])}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="Critical">حرج (Critical)</option>
                  <option value="High">مرتفع (High)</option>
                  <option value="Medium">متوسط (Medium)</option>
                  <option value="Low">منخفض (Low)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">مبررات الإدراج في الخطة السنوية:</label>
              <Textarea
                rows={2}
                value={newEngJustification}
                onChange={(e) => setNewEngJustification(e.target.value)}
                placeholder="شرح أسباب إدراج المهمة بناءً على تقييم المخاطر وتوصيات لجنة المراجعة..."
                className="text-xs"
                required
              />
            </div>

            <DialogFooter className="border-t border-border pt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsAddEngagementModalOpen(false)}
                className="text-xs"
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                size="sm"
                className="text-xs font-bold bg-primary text-primary-foreground"
              >
                حفظ وإدراج في مسودة الخطة
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* ========================================================================= */}
      {/* 9. DIALOG: NEW AMENDMENT MODAL */}
      {/* ========================================================================= */}
      <Dialog open={isNewAmendmentModalOpen} onOpenChange={setIsNewAmendmentModalOpen}>
        <DialogContent className="max-w-xl text-right p-6 rounded-2xl bg-card border-border">
          <DialogHeader className="space-y-1 border-b border-border pb-3 text-right">
            <DialogTitle className="text-base font-black text-foreground">
              تسجيل تعديل رسمي على الخطة السنوية المعتمدة
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              يخضع أي تغيير بعد الاعتماد لتوثيق أثر المخاطر وموافقة لجنة المراجعة
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateAmendment} className="space-y-3 py-2 text-xs">
            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">نوع التعديل:</label>
              <select
                value={newAmendType}
                onChange={(e) => setNewAmendType(e.target.value as PlanAmendmentRecord["changeType"])}
                className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
              >
                <option value="ADDITION">إضافة مهمة استثنائية طارئة</option>
                <option value="DEFERRAL">تأجيل موعد مهمة قائمة</option>
                <option value="CANCELLATION">إلغاء مهمة من الخطة</option>
                <option value="SCOPE_CHANGE">تعديل جوهري في نطاق المهمة</option>
              </select>
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">اسم المهمة المعنية بالتعديل:</label>
              <Input
                value={newAmendTitle}
                onChange={(e) => setNewAmendTitle(e.target.value)}
                placeholder="عنوان المهمة..."
                className="text-xs h-9"
                required
              />
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">مبررات التعديل:</label>
              <Textarea
                rows={2}
                value={newAmendJustification}
                onChange={(e) => setNewAmendJustification(e.target.value)}
                placeholder="أسباب التغيير أو ورود بلاغ احتيال أو طلب طارئ من المجلس..."
                className="text-xs"
                required
              />
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">تقييم أثر المخاطر على المنشأة:</label>
              <Input
                value={newAmendRiskImpact}
                onChange={(e) => setNewAmendRiskImpact(e.target.value)}
                placeholder="بيان مدى تأثير التعديل على تغطية المخاطر..."
                className="text-xs h-9"
                required
              />
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">أثر الساعات (من رصيد الطوارئ):</label>
              <Input
                type="number"
                value={newAmendHours}
                onChange={(e) => setNewAmendHours(parseInt(e.target.value, 10) || 0)}
                className="text-xs h-9 font-mono"
              />
            </div>

            <DialogFooter className="border-t border-border pt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsNewAmendmentModalOpen(false)}
                className="text-xs"
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                size="sm"
                className="text-xs font-bold bg-primary text-primary-foreground"
              >
                تسجيل التعديل وإرساله للجنة المراجعة
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

    </div>
  );
}
