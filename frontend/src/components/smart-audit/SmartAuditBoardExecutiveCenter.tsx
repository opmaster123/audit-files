import React, { useState } from "react";
import {
  Target,
  Clock,
  AlertTriangle,
  ShieldAlert,
  RotateCcw,
  AlertOctagon,
  CheckCircle2,
  ShieldCheck,
  Users,
  FileCheck2,
  Award,
  HelpCircle,
  Printer,
  Download,
  Search,
  Building2,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  Eye,
  Filter,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  Hash,
  ExternalLink,
  FileText,
  Layers,
  Scale,
  FileBadge,
  Lock,
  Vote,
  RefreshCw,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Briefcase,
  Share2
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  BoardPeriodKey,
  ExecutiveKpiCardData,
  BoardDecisionItem,
  PreviousResolutionItem,
  BoardInterventionItem,
  ManagementMandatedAction,
  BoardMeetingPackBundle,
} from "./smart-audit-types";
import {
  BOARD_KPIS_BY_PERIOD,
  INITIAL_BOARD_DECISION_ITEMS,
  INITIAL_PREVIOUS_RESOLUTIONS,
  INITIAL_BOARD_INTERVENTIONS,
  INITIAL_MANAGEMENT_MANDATED_ACTIONS,
  INITIAL_BOARD_MEETING_PACK,
} from "./smart-audit-board-reporting-mock-data";

export default function SmartAuditBoardExecutiveCenter() {
  const [selectedPeriod, setSelectedPeriod] = useState<BoardPeriodKey>("Q3_2026");
  const [activeTab, setActiveTab] = useState<string>("indicators");
  const [selectedKpiForDrilldown, setSelectedKpiForDrilldown] = useState<ExecutiveKpiCardData | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  // Meeting pack interactive state
  const [decisionItems, setDecisionItems] = useState<BoardDecisionItem[]>(INITIAL_BOARD_DECISION_ITEMS);
  const [resolutions, setResolutions] = useState<PreviousResolutionItem[]>(INITIAL_PREVIOUS_RESOLUTIONS);
  const [interventions] = useState<BoardInterventionItem[]>(INITIAL_BOARD_INTERVENTIONS);
  const [mandatedActions, setMandatedActions] = useState<ManagementMandatedAction[]>(INITIAL_MANAGEMENT_MANDATED_ACTIONS);
  const [isMeetingPackOpen, setIsMeetingPackOpen] = useState(false);

  // Current period KPI data
  const currentKpis = BOARD_KPIS_BY_PERIOD[selectedPeriod] || BOARD_KPIS_BY_PERIOD.Q3_2026;

  // Filtered KPIs
  const filteredKpis = currentKpis.filter((kpi) => {
    const matchesSearch =
      kpi.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      kpi.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      kpi.dataSource.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStatus =
      statusFilter === "ALL" ||
      (statusFilter === "CRITICAL" && (kpi.status === "critical" || kpi.status === "warning")) ||
      (statusFilter === "EXCELLENT" && (kpi.status === "excellent" || kpi.status === "good"));

    return matchesSearch && matchesStatus;
  });

  // Handler for Board Decisions voting
  const handleVoteDecision = (itemId: string, newStatus: BoardDecisionItem["status"]) => {
    setDecisionItems((prev) =>
      prev.map((item) => (item.id === itemId ? { ...item, status: newStatus } : item))
    );
  };

  // Icon Helper for KPI Cards
  const renderKpiIcon = (iconName: string, className = "w-5 h-5") => {
    switch (iconName) {
      case "Target":
        return <Target className={className} />;
      case "Clock":
        return <Clock className={className} />;
      case "AlertTriangle":
        return <AlertTriangle className={className} />;
      case "ShieldAlert":
        return <ShieldAlert className={className} />;
      case "RotateCcw":
        return <RotateCcw className={className} />;
      case "AlertOctagon":
        return <AlertOctagon className={className} />;
      case "CheckCircle2":
        return <CheckCircle2 className={className} />;
      case "ShieldCheck":
        return <ShieldCheck className={className} />;
      case "Users":
        return <Users className={className} />;
      case "FileCheck2":
        return <FileCheck2 className={className} />;
      case "Award":
        return <Award className={className} />;
      case "HelpCircle":
        return <HelpCircle className={className} />;
      default:
        return <Award className={className} />;
    }
  };

  // Status Badge Helper
  const renderStatusBadge = (status: ExecutiveKpiCardData["status"], label: string) => {
    switch (status) {
      case "excellent":
        return (
          <Badge variant="outline" className="border-success/30 bg-success/10 text-success text-[11px] font-bold gap-1">
            <CheckCircle2 className="w-3 h-3" />
            {label}
          </Badge>
        );
      case "good":
        return (
          <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary text-[11px] font-bold gap-1">
            <Check className="w-3 h-3" />
            {label}
          </Badge>
        );
      case "warning":
        return (
          <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning text-[11px] font-bold gap-1">
            <AlertTriangle className="w-3 h-3" />
            {label}
          </Badge>
        );
      case "critical":
        return (
          <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive text-[11px] font-bold gap-1">
            <AlertOctagon className="w-3 h-3" />
            {label}
          </Badge>
        );
      default:
        return <Badge variant="secondary">{label}</Badge>;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 font-sans text-right" dir="rtl">
      
      {/* ========================================================================= */}
      {/* 1. MASTER GOVERNANCE HEADER & DATA PROVENANCE BANNER */}
      {/* ========================================================================= */}
      <div className="bg-card border border-border p-5 rounded-2xl shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="border-primary/30 bg-primary/5 text-primary text-xs font-bold gap-1 px-3 py-0.5">
                مركز التقارير التنفيذية لمجلس الإدارة ولجنة المراجعة (Board & Audit Committee Cockpit)
              </Badge>
              <Badge variant="secondary" className="text-[11px] font-mono">
                IIA Global Standards 2024 • Corporate Governance Regs
              </Badge>
              <Badge variant="outline" className="border-success/30 bg-success/5 text-success text-[11px] font-bold">
                موثق بنسبة 100% من أوراق العمل وسجلات التدقيق
              </Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-foreground tracking-tight">
              لوحة الحوكمة والرقابة التنفيذية لمجلس الإدارة
            </h1>
            <p className="text-xs md:text-sm text-muted-foreground max-w-4xl leading-relaxed">
              منصة معلومات استراتيجية تمكّن أعضاء مجلس الإدارة ولجنة المراجعة من الإشراف الفعال واتخاذ القرارات السيادية، مبنية على 14 مؤشراً رئيسياً مدعومة بإمكانية التعمق الفوري في السجلات الفردية، ومقارنة الفترات الدورية، وتوليد حزمة اجتماعات اللجنة الرسمية.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
            {/* Period Selector */}
            <div className="flex items-center gap-1 bg-muted/60 p-1 rounded-xl border border-border">
              <span className="text-xs font-bold text-muted-foreground px-2">الفترة:</span>
              <button
                onClick={() => setSelectedPeriod("Q3_2026")}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  selectedPeriod === "Q3_2026"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                الربع الثالث 2026 (الحالي)
              </button>
              <button
                onClick={() => setSelectedPeriod("Q2_2026")}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  selectedPeriod === "Q2_2026"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                الربع الثاني 2026
              </button>
              <button
                onClick={() => setSelectedPeriod("YTD_2026")}
                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all ${
                  selectedPeriod === "YTD_2026"
                    ? "bg-primary text-primary-foreground shadow-xs"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                التراكمي YTD
              </button>
            </div>

            {/* Generate Board Meeting Pack Button */}
            <Button
              onClick={() => setIsMeetingPackOpen(true)}
              className="gap-2 font-bold shadow-xs text-xs"
            >
              <FileBadge className="w-4 h-4" />
              حزمة اجتماع لجنة المراجعة (Pack)
            </Button>
          </div>
        </div>

        {/* Data Provenance & Freshness Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border/60 text-xs text-muted-foreground">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="flex items-center gap-1.5 font-medium text-foreground">
              <Hash className="w-3.5 h-3.5 text-primary" />
              مصدر البيانات المعتمد:
              <span className="text-muted-foreground">السجل المركزي للملاحظات، مصفوفة المهام الميدانية، وسجل تقييم الجودة QAIP</span>
            </span>
            <span className="h-3 w-px bg-border hidden sm:inline" />
            <span className="flex items-center gap-1.5 font-medium text-foreground">
              <RefreshCw className="w-3.5 h-3.5 text-success" />
              تاريخ آخر مزامنة:
              <span className="text-muted-foreground">اليوم 14:30 (محدث آنياً)</span>
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="outline" className="border-border bg-muted/40 text-[10px] font-mono">
              بصمة الحوكمة: SHA-256:7f83b165...
            </Badge>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. NAVIGATION TABS (INDICATORS, MEETING PACK, DECISIONS, RESOLUTIONS, ETC.) */}
      {/* ========================================================================= */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-card border border-border p-1 rounded-2xl grid grid-cols-2 md:grid-cols-5 max-w-5xl h-auto gap-1">
          <TabsTrigger
            value="indicators"
            className="rounded-xl py-2.5 text-xs font-bold data-[state=active]:bg-primary/15 data-[state=active]:text-primary gap-1.5 transition-all"
          >
            <Target className="w-4 h-4 text-primary" />
            المؤشرات الـ 14 التنفيذية
          </TabsTrigger>

          <TabsTrigger
            value="decision_items"
            className="rounded-xl py-2.5 text-xs font-bold data-[state=active]:bg-primary/15 data-[state=active]:text-primary gap-1.5 transition-all"
          >
            <Vote className="w-4 h-4 text-primary" />
            موضوعات اتخاذ القرار ({decisionItems.length})
          </TabsTrigger>

          <TabsTrigger
            value="interventions"
            className="rounded-xl py-2.5 text-xs font-bold data-[state=active]:bg-primary/15 data-[state=active]:text-primary gap-1.5 transition-all"
          >
            <AlertOctagon className="w-4 h-4 text-destructive" />
            مسائل تتطلب التدخل ({interventions.length})
          </TabsTrigger>

          <TabsTrigger
            value="resolutions_log"
            className="rounded-xl py-2.5 text-xs font-bold data-[state=active]:bg-primary/15 data-[state=active]:text-primary gap-1.5 transition-all"
          >
            <FileCheck2 className="w-4 h-4 text-primary" />
            سجل القرارات السابقة ({resolutions.length})
          </TabsTrigger>

          <TabsTrigger
            value="mandated_actions"
            className="rounded-xl py-2.5 text-xs font-bold data-[state=active]:bg-primary/15 data-[state=active]:text-primary gap-1.5 transition-all"
          >
            <Users className="w-4 h-4 text-primary" />
            إجراءات الإدارة التنفيذية ({mandatedActions.length})
          </TabsTrigger>
        </TabsList>

        {/* ===================================================================== */}
        {/* TAB 1: THE 14 PRIMARY EXECUTIVE KPIS */}
        {/* ===================================================================== */}
        <TabsContent value="indicators" className="space-y-6">
          {/* Filter and Search Bar */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-card border border-border p-3 rounded-2xl shadow-xs">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="البحث في المؤشرات التنفيذية أو مصادر البيانات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-3 pr-9 py-2 bg-background border border-border rounded-xl text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-medium">التصنيف:</span>
              <button
                onClick={() => setStatusFilter("ALL")}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                  statusFilter === "ALL" ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                كافة المؤشرات ({currentKpis.length})
              </button>
              <button
                onClick={() => setStatusFilter("CRITICAL")}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                  statusFilter === "CRITICAL" ? "bg-destructive text-destructive-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                تتطلب متابعة
              </button>
              <button
                onClick={() => setStatusFilter("EXCELLENT")}
                className={`px-3 py-1 text-xs font-semibold rounded-lg transition-all ${
                  statusFilter === "EXCELLENT" ? "bg-success text-success-foreground" : "bg-muted text-muted-foreground hover:text-foreground"
                }`}
              >
                مطابقة وممتازة
              </button>
            </div>
          </div>

          {/* KPI GRID (14 CARDS) */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredKpis.map((kpi, idx) => (
              <Card
                key={kpi.id}
                onClick={() => setSelectedKpiForDrilldown(kpi)}
                className="hover:border-primary/50 transition-all cursor-pointer shadow-xs hover:shadow-md group relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 left-0 h-1 bg-border group-hover:bg-primary transition-colors" />

                <CardHeader className="pb-2 pt-4 px-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-xl bg-primary/10 text-primary shrink-0">
                        {renderKpiIcon(kpi.iconName)}
                      </div>
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono text-muted-foreground"># {idx + 1}</span>
                          <CardTitle className="text-sm font-bold text-foreground leading-snug">
                            {kpi.title}
                          </CardTitle>
                        </div>
                        <CardDescription className="text-[11px] line-clamp-1 mt-0.5">
                          {kpi.subtitle}
                        </CardDescription>
                      </div>
                    </div>

                    <div className="shrink-0">
                      {renderStatusBadge(kpi.status, kpi.statusLabel)}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="px-4 pb-4 space-y-3">
                  {/* Current Metric Value */}
                  <div className="flex items-baseline justify-between pt-1">
                    <div className="text-2xl font-black text-foreground tracking-tight">
                      {kpi.currentValue}
                    </div>

                    {/* Trend vs Previous Period */}
                    <div className="flex items-center gap-1 text-xs font-bold">
                      {kpi.changeDirection === "improved" ? (
                        <span className="flex items-center text-success bg-success/10 px-2 py-0.5 rounded-md">
                          <ArrowUpRight className="w-3.5 h-3.5 ml-0.5" />
                          +{kpi.changePercentage}%
                        </span>
                      ) : kpi.changeDirection === "declined" ? (
                        <span className="flex items-center text-destructive bg-destructive/10 px-2 py-0.5 rounded-md">
                          <ArrowDownRight className="w-3.5 h-3.5 ml-0.5" />
                          -{Math.abs(kpi.changePercentage)}%
                        </span>
                      ) : (
                        <span className="text-muted-foreground bg-muted px-2 py-0.5 rounded-md">
                          مستقر
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Benchmark & Target */}
                  <div className="bg-muted/40 p-2.5 rounded-xl border border-border/60 text-xs space-y-1">
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>المستهدف / المعيار:</span>
                      <span className="font-semibold text-foreground">{kpi.benchmarkOrTarget}</span>
                    </div>
                    <div className="flex items-center justify-between text-muted-foreground">
                      <span>الفترة السابقة المقارنة:</span>
                      <span className="font-semibold text-foreground">{kpi.prevPeriodValue}</span>
                    </div>
                  </div>

                  {/* Provenance Footer & Drilldown Cue */}
                  <div className="pt-2 border-t border-border/50 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span className="line-clamp-1 max-w-[200px]" title={kpi.dataSource}>
                      المصدر: {kpi.dataSource}
                    </span>
                    <span className="text-primary font-bold flex items-center gap-1 group-hover:underline shrink-0">
                      عرض التفاصيل
                      <Eye className="w-3 h-3" />
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 2: ACTIONABLE ITEMS FOR BOARD / AUDIT COMMITTEE DECISION */}
        {/* ===================================================================== */}
        <TabsContent value="decision_items" className="space-y-4">
          <div className="bg-muted/40 border border-border p-4 rounded-2xl flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-foreground">
                الموضوعات المعروضة على لجنة المراجعة ومجلس الإدارة لاتخاذ قرار سيادي
              </h3>
              <p className="text-xs text-muted-foreground">
                يمكن لأعضاء اللجنة تسجيل التصويت المبدئي، اعتماد التوصيات، أو إرجاء البت لمزيد من الدراسة.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-primary/30 text-primary font-bold">
                إجمالي الموضوعات: {decisionItems.length}
              </Badge>
            </div>
          </div>

          <div className="space-y-4">
            {decisionItems.map((item, idx) => (
              <Card key={item.id} className="border-border shadow-xs hover:border-primary/40 transition-all">
                <CardHeader className="pb-3 pt-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <Badge variant="secondary" className="font-mono text-xs">
                        {item.refCode}
                      </Badge>
                      <CardTitle className="text-base font-bold text-foreground">
                        {idx + 1}. {item.title}
                      </CardTitle>
                    </div>

                    <Badge
                      variant="outline"
                      className={`text-xs font-bold ${
                        item.status === "Approved"
                          ? "border-success/30 bg-success/10 text-success"
                          : item.status === "Rejected"
                          ? "border-destructive/30 bg-destructive/10 text-destructive"
                          : "border-warning/30 bg-warning/10 text-warning"
                      }`}
                    >
                      {item.status === "Pending Decision" && "بانتظار قرار اللجنة"}
                      {item.status === "Approved" && "تمت الموافقة والاعتماد"}
                      {item.status === "Rejected" && "مرفوض من اللجنة"}
                      {item.status === "Referred For Further Study" && "معاد لمزيد من الدراسة"}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-muted/30 p-3 rounded-xl border border-border/50">
                    <div className="space-y-1">
                      <span className="font-bold text-foreground">الخلفية والسياق:</span>
                      <p className="text-muted-foreground leading-relaxed">{item.background}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="font-bold text-foreground">المسوغ الرقابي والحوكمي:</span>
                      <p className="text-muted-foreground leading-relaxed">{item.rationale}</p>
                    </div>
                  </div>

                  <div className="bg-primary/5 border border-primary/20 p-3 rounded-xl space-y-1">
                    <span className="font-bold text-primary flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      الإجراء المقترح من رئيس المراجعة التنفيذي (CAE Recommended Action):
                    </span>
                    <p className="text-foreground leading-relaxed font-medium">
                      {item.recommendedAction}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border/60">
                    <div className="flex items-center gap-4 text-muted-foreground">
                      <span>الجهة المسؤولة: <strong className="text-foreground">{item.ownerRole}</strong></span>
                      <span className="h-3 w-px bg-border" />
                      <span>الأثر في حال التأخير: <strong className="text-destructive">{item.impactOfDelay}</strong></span>
                    </div>

                    {/* Voting Actions */}
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-muted-foreground ml-1">تسجيل القرار:</span>
                      <Button
                        size="sm"
                        variant={item.status === "Approved" ? "default" : "outline"}
                        onClick={() => handleVoteDecision(item.id, "Approved")}
                        className="h-7 text-xs font-bold gap-1"
                      >
                        <Check className="w-3 h-3 text-success" />
                        موافقة
                      </Button>
                      <Button
                        size="sm"
                        variant={item.status === "Referred For Further Study" ? "default" : "outline"}
                        onClick={() => handleVoteDecision(item.id, "Referred For Further Study")}
                        className="h-7 text-xs font-bold gap-1"
                      >
                        <RotateCcw className="w-3 h-3 text-warning" />
                        مزيد من الدراسة
                      </Button>
                      <Button
                        size="sm"
                        variant={item.status === "Rejected" ? "destructive" : "outline"}
                        onClick={() => handleVoteDecision(item.id, "Rejected")}
                        className="h-7 text-xs font-bold gap-1"
                      >
                        <X className="w-3 h-3" />
                        رفض
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 3: MATTERS REQUIRING BOARD / AC INTERVENTION */}
        {/* ===================================================================== */}
        <TabsContent value="interventions" className="space-y-4">
          <div className="bg-destructive/5 border border-destructive/20 p-4 rounded-2xl flex items-center justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-destructive flex items-center gap-2">
                <AlertOctagon className="w-4 h-4" />
                المسائل والقضايا الجوهرية التي تتطلب تدخل مجلس الإدارة أو لجنة المراجعة
              </h3>
              <p className="text-xs text-muted-foreground">
                قضايا حوكمة ملحة وقيود نطاق تمس استقلالية وفعالية المراجعة الداخلية ولا تملك الإدارة التنفيذية صلاحية حلها بمفردها.
              </p>
            </div>
            <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive font-bold">
              {interventions.length} قضايا مصعدة
            </Badge>
          </div>

          <div className="space-y-4">
            {interventions.map((item, idx) => (
              <Card key={item.id} className="border-border shadow-xs">
                <CardHeader className="pb-3 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="destructive" className="text-xs font-bold">
                        {item.severity === "Critical" ? "حرج للغاية" : "عالي الخطورة"}
                      </Badge>
                      <span className="font-mono text-xs text-muted-foreground">{item.caseRef}</span>
                      <CardTitle className="text-sm font-bold text-foreground">
                        {idx + 1}. {item.title}
                      </CardTitle>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {item.department}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 text-xs">
                  <p className="text-muted-foreground leading-relaxed bg-muted/30 p-3 rounded-xl border border-border/50">
                    <strong className="text-foreground">ملخص القضية: </strong>
                    {item.summary}
                  </p>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="bg-card border border-border p-3 rounded-xl space-y-1">
                      <span className="font-bold text-foreground">لماذا تتطلب تدخل المجلس / اللجنة؟</span>
                      <p className="text-muted-foreground">{item.whyRequiresBoardIntervention}</p>
                    </div>
                    <div className="bg-destructive/5 border border-destructive/20 p-3 rounded-xl space-y-1">
                      <span className="font-bold text-destructive">العواقب في حال عدم المعالجة:</span>
                      <p className="text-muted-foreground">{item.consequenceIfNotAddressed}</p>
                    </div>
                  </div>

                  <div className="bg-primary/5 border border-primary/20 p-3 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="space-y-0.5">
                      <span className="font-bold text-primary">توصية رئيس المراجعة التنفيذي:</span>
                      <p className="text-foreground font-medium">{item.caeRecommendation}</p>
                    </div>
                    <Button size="sm" className="shrink-0 text-xs font-bold gap-1">
                      <FileCheck2 className="w-3.5 h-3.5" />
                      إصدار قرار وتوجيه ملزم
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 4: PREVIOUS RESOLUTIONS LOG & IMPLEMENTATION STATUS */}
        {/* ===================================================================== */}
        <TabsContent value="resolutions_log" className="space-y-4">
          <div className="bg-muted/40 border border-border p-4 rounded-2xl flex items-center justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-foreground">
                سجل قرارات لجنة المراجعة السابقة ومتابعة نسب تنفيذها
              </h3>
              <p className="text-xs text-muted-foreground">
                تتبع التزام الإدارة التنفيذية بتنفيذ القرارات المعتمدة في الاجتماعات الدورية السابقة.
              </p>
            </div>
            <Badge variant="outline" className="border-primary/30 text-primary font-bold">
              {resolutions.length} قرارات مسجلة
            </Badge>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-xs">
            <table className="w-full text-right text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-bold">
                <tr>
                  <th className="py-3 px-4">رقم القرار وتاريخه</th>
                  <th className="py-3 px-4">منطوق القرار وتوجيه اللجنة</th>
                  <th className="py-3 px-4">المسؤول التنفيذي المكلف</th>
                  <th className="py-3 px-4">تاريخ الاستحقاق</th>
                  <th className="py-3 px-4 text-center">نسبة الإنجاز</th>
                  <th className="py-3 px-4 text-center">الحالة</th>
                  <th className="py-3 px-4">ملاحظات التحقق المستقل</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {resolutions.map((res) => (
                  <tr key={res.id} className="hover:bg-muted/20 transition-colors">
                    <td className="py-3 px-4 whitespace-nowrap">
                      <div className="font-bold text-foreground">{res.resolutionNo}</div>
                      <div className="text-[11px] text-muted-foreground font-mono">{res.meetingDate}</div>
                    </td>
                    <td className="py-3 px-4 max-w-sm">
                      <p className="text-foreground font-medium leading-relaxed">{res.resolutionText}</p>
                    </td>
                    <td className="py-3 px-4 font-semibold text-foreground whitespace-nowrap">
                      {res.assignedExecutive}
                    </td>
                    <td className="py-3 px-4 font-mono text-muted-foreground whitespace-nowrap">
                      {res.targetCompletionDate}
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <div className="flex items-center justify-center gap-2">
                        <Progress value={res.implementationPercentage} className="w-16 h-2" />
                        <span className="font-bold text-foreground font-mono">{res.implementationPercentage}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center whitespace-nowrap">
                      <Badge
                        variant="outline"
                        className={`text-[11px] font-bold ${
                          res.currentStatus === "Fully Implemented"
                            ? "border-success/30 bg-success/10 text-success"
                            : res.currentStatus === "In Progress - On Track"
                            ? "border-primary/30 bg-primary/10 text-primary"
                            : "border-destructive/30 bg-destructive/10 text-destructive"
                        }`}
                      >
                        {res.currentStatus === "Fully Implemented" && "منفذ بالكامل ومتحقق منه"}
                        {res.currentStatus === "In Progress - On Track" && "قيد التنفيذ ضمن الجدول"}
                        {res.currentStatus === "Overdue - Escalated" && "متأخر ومصعد للجنة"}
                      </Badge>
                    </td>
                    <td className="py-3 px-4 text-muted-foreground text-[11px] max-w-xs">
                      {res.notes}
                      {res.evidenceRef && (
                        <span className="block font-mono text-[10px] text-primary mt-0.5">
                          دليل: {res.evidenceRef}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 5: MANDATED EXECUTIVE ACTIONS & FOLLOW-UPS */}
        {/* ===================================================================== */}
        <TabsContent value="mandated_actions" className="space-y-4">
          <div className="bg-muted/40 border border-border p-4 rounded-2xl flex items-center justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-foreground">
                مصفوفة الإجراءات والالتزامات المطلوبة من الإدارة التنفيذية
              </h3>
              <p className="text-xs text-muted-foreground">
                التكليفات الصريحة الموجهة للرؤساء التنفيذيين ومديري القطاعات ومؤشرات قياس الامتثال.
              </p>
            </div>
            <Badge variant="outline" className="border-primary/30 text-primary font-bold">
              {mandatedActions.length} تكليفات نشطة
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {mandatedActions.map((action, idx) => (
              <Card key={action.actionId} className="border-border shadow-xs hover:border-primary/40 transition-all">
                <CardHeader className="pb-2 pt-4">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary" className="font-mono text-xs">
                      {action.actionId}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`text-xs font-bold ${
                        action.complianceLevel === "Compliant"
                          ? "border-success/30 bg-success/10 text-success"
                          : action.complianceLevel === "Pending Review"
                          ? "border-warning/30 bg-warning/10 text-warning"
                          : "border-destructive/30 bg-destructive/10 text-destructive"
                      }`}
                    >
                      {action.complianceLevel === "Compliant" && "ممتثل ومكتمل"}
                      {action.complianceLevel === "Pending Review" && "قيد المتابعة والتدقيق"}
                      {action.complianceLevel === "Breached" && "مخالف للموعد"}
                    </Badge>
                  </div>
                  <CardTitle className="text-sm font-bold text-foreground mt-2">
                    {idx + 1}. {action.mandate}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between text-muted-foreground pt-1 border-t border-border/50">
                    <span>المسؤول التنفيذي:</span>
                    <strong className="text-foreground">{action.executiveOwner}</strong>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>الإدارة / القطاع:</span>
                    <strong className="text-foreground">{action.department}</strong>
                  </div>
                  <div className="flex items-center justify-between text-muted-foreground">
                    <span>تاريخ الاستحقاق الملزم:</span>
                    <span className="font-mono font-bold text-foreground">{action.dueDate}</span>
                  </div>
                  <div className="bg-muted/40 p-2 rounded-xl text-[11px] text-muted-foreground">
                    <strong className="text-foreground">مؤشر التحقق: </strong>
                    {action.kpiTracking}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* ========================================================================= */}
      {/* 3. DRILLDOWN MODAL: FROM HIGH-LEVEL KPI TO DETAILED RECORDS */}
      {/* ========================================================================= */}
      <Dialog
        open={!!selectedKpiForDrilldown}
        onOpenChange={(open) => !open && setSelectedKpiForDrilldown(null)}
      >
        <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto text-right font-sans" dir="rtl">
          {selectedKpiForDrilldown && (
            <div className="space-y-5">
              <DialogHeader className="text-right space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="p-2 rounded-xl bg-primary/10 text-primary">
                      {renderKpiIcon(selectedKpiForDrilldown.iconName)}
                    </div>
                    <div>
                      <DialogTitle className="text-lg font-black text-foreground">
                        {selectedKpiForDrilldown.drilldownTitle}
                      </DialogTitle>
                      <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                        {selectedKpiForDrilldown.drilldownDescription}
                      </DialogDescription>
                    </div>
                  </div>
                  {renderStatusBadge(selectedKpiForDrilldown.status, selectedKpiForDrilldown.statusLabel)}
                </div>
              </DialogHeader>

              {/* KPI Benchmark Summary in Drilldown */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-muted/40 p-3 rounded-2xl border border-border text-xs">
                <div>
                  <span className="text-muted-foreground block">القيمة الحالية:</span>
                  <span className="text-base font-black text-foreground">{selectedKpiForDrilldown.currentValue}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block">المستهدف / المعيار:</span>
                  <span className="text-base font-bold text-foreground">{selectedKpiForDrilldown.benchmarkOrTarget}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block">الفترة السابقة:</span>
                  <span className="text-base font-bold text-foreground">{selectedKpiForDrilldown.prevPeriodValue}</span>
                </div>
                <div>
                  <span className="text-muted-foreground block">نسبة التغير والتطور:</span>
                  <span className="text-base font-bold text-success">+{selectedKpiForDrilldown.changePercentage}%</span>
                </div>
              </div>

              {/* Underlying Detailed Records Table */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-foreground flex items-center justify-between">
                  <span>السجلات الفردية التفصيلية المرتبطة بالمؤشر ({selectedKpiForDrilldown.records.length} سجلات)</span>
                  <span className="text-[11px] text-muted-foreground font-normal">مرتبطة بالأدلة المعتمدة</span>
                </h4>

                {selectedKpiForDrilldown.records.length > 0 ? (
                  <div className="overflow-x-auto rounded-xl border border-border bg-card">
                    <table className="w-full text-right text-xs">
                      <thead className="bg-muted/50 border-b border-border text-muted-foreground font-bold">
                        <tr>
                          <th className="py-2.5 px-3">الرمز</th>
                          <th className="py-2.5 px-3">العنوان والبيان الفعلي</th>
                          <th className="py-2.5 px-3">الإدارة / المسؤول</th>
                          <th className="py-2.5 px-3 text-center">المعيار أو القيمة</th>
                          <th className="py-2.5 px-3 text-center">الحالة</th>
                          <th className="py-2.5 px-3">الملاحظات وسبل المعالجة</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {selectedKpiForDrilldown.records.map((rec) => (
                          <tr key={rec.id} className="hover:bg-muted/20 transition-colors">
                            <td className="py-2.5 px-3 font-mono font-bold text-primary whitespace-nowrap">
                              {rec.code}
                            </td>
                            <td className="py-2.5 px-3 font-medium text-foreground max-w-xs">
                              {rec.title}
                            </td>
                            <td className="py-2.5 px-3 text-muted-foreground whitespace-nowrap">
                              {rec.ownerOrDept}
                            </td>
                            <td className="py-2.5 px-3 text-center font-bold text-foreground whitespace-nowrap">
                              {rec.metricOrValue}
                            </td>
                            <td className="py-2.5 px-3 text-center whitespace-nowrap">
                              <Badge
                                variant="outline"
                                className={`text-[10px] font-bold ${
                                  rec.severityOrImpact === "Critical"
                                    ? "border-destructive/30 bg-destructive/10 text-destructive"
                                    : rec.severityOrImpact === "High"
                                    ? "border-warning/30 bg-warning/10 text-warning"
                                    : "border-primary/30 bg-primary/10 text-primary"
                                }`}
                              >
                                {rec.statusBadge}
                              </Badge>
                            </td>
                            <td className="py-2.5 px-3 text-muted-foreground text-[11px] max-w-sm">
                              {rec.notes}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="p-8 text-center bg-muted/20 border border-border rounded-xl text-muted-foreground text-xs">
                    لا توجد سجلات انحراف أو قضايا معلقة لهذه الفترة. المؤشر يحقق المستهدف بنسبة 100%.
                  </div>
                )}
              </div>

              {/* Provenance & Lineage Footer */}
              <div className="pt-3 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-muted-foreground bg-muted/20 p-3 rounded-xl">
                <div>
                  <strong className="text-foreground">مصدر البيانات الدقيق: </strong>
                  {selectedKpiForDrilldown.dataSource}
                </div>
                <div>
                  <strong className="text-foreground">آخر تحديث ومزامنة: </strong>
                  {selectedKpiForDrilldown.lastSyncTimestamp}
                </div>
              </div>

              <DialogFooter className="sm:justify-between gap-2 pt-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedKpiForDrilldown(null)}
                  className="text-xs"
                >
                  إغلاق النافذة
                </Button>
                <Button
                  size="sm"
                  onClick={() => window.print()}
                  className="gap-1.5 text-xs font-bold"
                >
                  <Printer className="w-3.5 h-3.5" />
                  طباعة تفاصيل المؤشر
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ========================================================================= */}
      {/* 4. AUDIT COMMITTEE MEETING PACK MODAL & VIEWER */}
      {/* ========================================================================= */}
      <Dialog open={isMeetingPackOpen} onOpenChange={setIsMeetingPackOpen}>
        <DialogContent className="max-w-5xl max-h-[90vh] overflow-y-auto text-right font-sans" dir="rtl">
          <div className="space-y-6">
            <DialogHeader className="text-right space-y-2 border-b border-border pb-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="border-primary/30 text-primary font-mono text-xs">
                      {INITIAL_BOARD_MEETING_PACK.packRef}
                    </Badge>
                    <Badge variant="secondary" className="text-xs font-bold">
                      {INITIAL_BOARD_MEETING_PACK.quarter}
                    </Badge>
                  </div>
                  <DialogTitle className="text-xl font-black text-foreground">
                    حزمة اجتماع لجنة المراجعة ومجلس الإدارة الرسمية (Board Meeting Pack)
                  </DialogTitle>
                  <DialogDescription className="text-xs text-muted-foreground">
                    {INITIAL_BOARD_MEETING_PACK.committeeName} • انعقاد: {INITIAL_BOARD_MEETING_PACK.meetingDate}
                  </DialogDescription>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => window.print()}
                    className="gap-1.5 text-xs font-bold"
                  >
                    <Printer className="w-3.5 h-3.5" />
                    طباعة الحزمة الرسمية
                  </Button>
                  <Button
                    size="sm"
                    onClick={() => setIsMeetingPackOpen(false)}
                    className="text-xs"
                  >
                    تم الاطلاع
                  </Button>
                </div>
              </div>
            </DialogHeader>

            {/* Meeting Pack Sections */}
            <div className="space-y-6 text-xs">
              
              {/* 1. Executive Summary Statement */}
              <div className="bg-card border border-border p-4 rounded-2xl space-y-2">
                <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <FileText className="w-4 h-4 text-primary" />
                  أولاً: الملخص التنفيذي المرفوع للجنة المراجعة
                </h4>
                <p className="text-muted-foreground leading-relaxed text-xs">
                  {INITIAL_BOARD_MEETING_PACK.executiveSummaryStatement}
                </p>
              </div>

              {/* 2. Internal Control Opinion */}
              <div className="bg-primary/5 border border-primary/20 p-4 rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold text-primary flex items-center gap-2">
                    <Scale className="w-4 h-4" />
                    ثانياً: الرأي المهني في كفاية وفعالية أنظمة الرقابة الداخلية
                  </h4>
                  <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning font-bold">
                    مرضي مع تحفظات (Qualified / Needs Improvement)
                  </Badge>
                </div>
                <p className="text-foreground leading-relaxed font-medium">
                  {INITIAL_BOARD_MEETING_PACK.opinionDetails}
                </p>
              </div>

              {/* 3. Actionable Decision Items Preview */}
              <div className="bg-card border border-border p-4 rounded-2xl space-y-3">
                <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <Vote className="w-4 h-4 text-primary" />
                  ثالثاً: الموضوعات المطلوب اتخاذ قرار بشأنها في هذا الاجتماع ({decisionItems.length} موضوعات)
                </h4>
                <div className="space-y-2">
                  {decisionItems.map((item, i) => (
                    <div key={item.id} className="p-3 rounded-xl bg-muted/40 border border-border/60 flex items-center justify-between gap-3">
                      <div>
                        <span className="font-bold text-foreground block">{i + 1}. {item.title}</span>
                        <span className="text-[11px] text-muted-foreground">{item.recommendedAction}</span>
                      </div>
                      <Badge variant="outline" className="shrink-0 text-[11px] font-bold">
                        {item.status}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4. Matters for Intervention Preview */}
              <div className="bg-card border border-border p-4 rounded-2xl space-y-3">
                <h4 className="text-sm font-bold text-destructive flex items-center gap-2">
                  <AlertOctagon className="w-4 h-4" />
                  رابعاً: المسائل التي تتطلب تصعيداً وتوجيهاً ملزماً من المجلس ({interventions.length} قضايا)
                </h4>
                <div className="space-y-2">
                  {interventions.map((item, i) => (
                    <div key={item.id} className="p-3 rounded-xl bg-destructive/5 border border-destructive/20 flex items-center justify-between gap-3">
                      <div>
                        <span className="font-bold text-foreground block">{i + 1}. {item.title} ({item.department})</span>
                        <span className="text-[11px] text-muted-foreground">{item.whyRequiresBoardIntervention}</span>
                      </div>
                      <Badge variant="destructive" className="shrink-0 text-[10px]">
                        {item.severity}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* 5. Previous Resolutions Status */}
              <div className="bg-card border border-border p-4 rounded-2xl space-y-3">
                <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-primary" />
                  خامساً: موقف تنفيذ قرارات اللجنة الصادرة في الاجتماع السابق
                </h4>
                <div className="space-y-2">
                  {resolutions.map((res) => (
                    <div key={res.id} className="p-2.5 rounded-xl bg-muted/40 border border-border/60 flex items-center justify-between gap-2 text-[11px]">
                      <div>
                        <strong className="text-foreground">{res.resolutionNo}: </strong>
                        <span className="text-muted-foreground">{res.resolutionText}</span>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <span className="font-mono font-bold text-foreground">{res.implementationPercentage}%</span>
                        <Badge variant="outline" className="text-[10px]">
                          {res.currentStatus}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* 6. Mandated Actions */}
              <div className="bg-card border border-border p-4 rounded-2xl space-y-3">
                <h4 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  سادساً: الإجراءات والتكليفات المطلوبة من الإدارة التنفيذية
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {mandatedActions.map((act) => (
                    <div key={act.actionId} className="p-2.5 rounded-xl bg-muted/40 border border-border/60 space-y-1">
                      <div className="flex items-center justify-between font-bold text-foreground">
                        <span>{act.executiveOwner} ({act.department})</span>
                        <span className="font-mono text-[10px] text-primary">{act.dueDate}</span>
                      </div>
                      <p className="text-muted-foreground text-[11px]">{act.mandate}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verification & Sign-off Stamp */}
              <div className="p-4 rounded-2xl bg-muted/30 border border-border flex flex-col sm:flex-row items-center justify-between gap-3 text-muted-foreground">
                <div className="space-y-0.5">
                  <div className="font-bold text-foreground">{INITIAL_BOARD_MEETING_PACK.generatedBy}</div>
                  <div className="font-mono text-[11px]">{INITIAL_BOARD_MEETING_PACK.cryptographicVerificationHash}</div>
                </div>
                <div className="text-left sm:text-right">
                  <Badge variant="outline" className="border-success/30 text-success font-bold text-xs">
                    معتمد رسمياً وجاهز للاجتماع
                  </Badge>
                </div>
              </div>

            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
