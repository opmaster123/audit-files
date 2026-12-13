import React, { useState, useMemo } from "react";
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Minus,
  Sliders,
  Filter,
  Search,
  Plus,
  Edit3,
  Trash2,
  Eye,
  CheckCircle2,
  Clock,
  Building2,
  FileText,
  Printer,
  ChevronDown,
  Layers,
  ArrowRight,
  RefreshCw,
  AlertCircle,
  HelpCircle,
  FolderTree,
  Activity,
  SlidersHorizontal,
  Flame,
  Check,
  X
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
  EnterpriseRiskItem,
  RiskCategory,
  RiskAppetiteZone,
  RiskTreatmentStrategy,
  RiskTrendDirection,
  ControlEffectivenessRating,
  RiskScoringMethodologyConfig,
} from "./smart-audit-types";

import {
  DEFAULT_RISK_METHODOLOGY_CONFIG,
  INITIAL_ENTERPRISE_RISKS,
  calculateResidualScore,
  determineAppetiteZone,
} from "./smart-audit-risk-mock-data";

export default function SmartAuditEnterpriseRiskRegister() {
  // Navigation & Sub-Tabs
  const [activeSubTab, setActiveSubTab] = useState<string>("register");

  // Risks State
  const [risks, setRisks] = useState<EnterpriseRiskItem[]>(INITIAL_ENTERPRISE_RISKS);

  // Methodology & Weights Engine Config
  const [methodologyConfig, setMethodologyConfig] = useState<RiskScoringMethodologyConfig>(
    DEFAULT_RISK_METHODOLOGY_CONFIG
  );
  const [methodologyFeedback, setMethodologyFeedback] = useState<string | null>(null);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [subsidiaryFilter, setSubsidiaryFilter] = useState<string>("ALL");
  const [appetiteFilter, setAppetiteFilter] = useState<string>("ALL");
  const [trendFilter, setTrendFilter] = useState<string>("ALL");

  // Heatmap State
  const [heatmapMode, setHeatmapMode] = useState<"residual" | "inherent">("residual");
  const [selectedHeatmapCell, setSelectedHeatmapCell] = useState<{
    likelihood: number;
    impact: number;
  } | null>(null);

  // Modals State
  const [selectedRiskForDetails, setSelectedRiskForDetails] = useState<EnterpriseRiskItem | null>(null);
  const [isAddingRisk, setIsAddingRisk] = useState<boolean>(false);
  const [editingRisk, setEditingRisk] = useState<EnterpriseRiskItem | null>(null);

  // Form State for Adding / Editing
  const initialFormState: Partial<EnterpriseRiskItem> = {
    riskCode: `RSK-${Math.floor(100 + Math.random() * 900)}`,
    riskName: "",
    riskDescription: "",
    riskSource: "INTERNAL_PROCESS",
    category: "OPERATIONAL",
    categoryAr: "تشغيلي",
    department: "",
    businessProcess: "",
    branchOrSubsidiary: "",
    rootCauses: [],
    potentialEvents: [],
    impactFinancial: "",
    impactOperational: "",
    impactRegulatory: "",
    impactReputational: "",
    existingControls: [],
    riskOwner: "",
    likelihood: 3,
    impact: 3,
    controlEffectiveness: "PARTIALLY_EFFECTIVE",
    kriName: "",
    kriCurrentValue: "",
    kriThreshold: "",
    kriStatus: "AMBER",
    treatmentStrategy: "MITIGATE",
    treatmentActionPlan: "",
    treatmentOwner: "",
    dueDate: new Date().toISOString().split("T")[0],
    currentStatus: "OPEN",
    supportingEvidence: "",
    trend: "STABLE",
  };

  const [formData, setFormData] = useState<Partial<EnterpriseRiskItem>>(initialFormState);
  const [formCausesText, setFormCausesText] = useState<string>("");
  const [formEventsText, setFormEventsText] = useState<string>("");
  const [formControlsText, setFormControlsText] = useState<string>("");

  // =========================================================================
  // FILTERING LOGIC
  // =========================================================================
  const filteredRisks = useMemo(() => {
    return risks.filter((r) => {
      const matchesSearch =
        searchQuery.trim() === "" ||
        r.riskCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.riskName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.businessProcess.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.riskOwner.toLowerCase().includes(searchQuery.toLowerCase()) ||
        r.branchOrSubsidiary.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesCategory = categoryFilter === "ALL" || r.category === categoryFilter;
      const matchesSubsidiary =
        subsidiaryFilter === "ALL" || r.branchOrSubsidiary.includes(subsidiaryFilter);
      const matchesAppetite = appetiteFilter === "ALL" || r.appetiteStatus === appetiteFilter;
      const matchesTrend = trendFilter === "ALL" || r.trend === trendFilter;

      const matchesHeatmapCell =
        !selectedHeatmapCell ||
        (heatmapMode === "residual"
          ? Math.min(5, Math.max(1, Math.ceil(r.residualRiskScore / 5))) === selectedHeatmapCell.impact &&
            r.likelihood === selectedHeatmapCell.likelihood
          : r.likelihood === selectedHeatmapCell.likelihood && r.impact === selectedHeatmapCell.impact);

      return (
        matchesSearch &&
        matchesCategory &&
        matchesSubsidiary &&
        matchesAppetite &&
        matchesTrend &&
        matchesHeatmapCell
      );
    });
  }, [
    risks,
    searchQuery,
    categoryFilter,
    subsidiaryFilter,
    appetiteFilter,
    trendFilter,
    selectedHeatmapCell,
    heatmapMode,
  ]);

  // Unique Subsidiaries/Branches for filter dropdown
  const uniqueSubsidiaries = useMemo(() => {
    const set = new Set<string>();
    risks.forEach((r) => {
      if (r.branchOrSubsidiary) set.add(r.branchOrSubsidiary);
    });
    return Array.from(set);
  }, [risks]);

  // Summary Metrics
  const metrics = useMemo(() => {
    const total = risks.length;
    const breachedTolerance = risks.filter((r) => r.appetiteStatus === "BREACHED_TOLERANCE").length;
    const withinTolerance = risks.filter((r) => r.appetiteStatus === "WITHIN_TOLERANCE").length;
    const withinAppetite = risks.filter((r) => r.appetiteStatus === "WITHIN_APPETITE").length;
    const kriRed = risks.filter((r) => r.kriStatus === "RED").length;
    const risingTrend = risks.filter((r) => r.trend === "RISING").length;
    return { total, breachedTolerance, withinTolerance, withinAppetite, kriRed, risingTrend };
  }, [risks]);

  // =========================================================================
  // DYNAMIC METHODOLOGY RECALCULATION
  // =========================================================================
  const handleApplyMethodology = () => {
    const updatedRisks = risks.map((r) => {
      const newResidual = calculateResidualScore(
        r.likelihood,
        r.impact,
        r.controlEffectiveness,
        methodologyConfig
      );
      const newZone = determineAppetiteZone(newResidual, methodologyConfig);
      return {
        ...r,
        residualRiskScore: newResidual,
        appetiteStatus: newZone,
      };
    });
    setRisks(updatedRisks);
    setMethodologyFeedback("تم تطبيق المنهجية والأوزان وإعادة احتساب الخطر المتبقي وشهية المخاطر بنجاح!");
    setTimeout(() => setMethodologyFeedback(null), 4000);
  };

  const handleResetMethodology = () => {
    setMethodologyConfig(DEFAULT_RISK_METHODOLOGY_CONFIG);
    const updatedRisks = risks.map((r) => {
      const newResidual = calculateResidualScore(
        r.likelihood,
        r.impact,
        r.controlEffectiveness,
        DEFAULT_RISK_METHODOLOGY_CONFIG
      );
      const newZone = determineAppetiteZone(newResidual, DEFAULT_RISK_METHODOLOGY_CONFIG);
      return {
        ...r,
        residualRiskScore: newResidual,
        appetiteStatus: newZone,
      };
    });
    setRisks(updatedRisks);
    setMethodologyFeedback("تمت استعادة المنهجية والحدود الافتراضية بنجاح.");
    setTimeout(() => setMethodologyFeedback(null), 4000);
  };

  // =========================================================================
  // ADD / EDIT RISK HANDLERS
  // =========================================================================
  const handleOpenAddModal = () => {
    const nextCode = `RSK-${Math.floor(100 + Math.random() * 900)}`;
    setFormData({
      ...initialFormState,
      riskCode: nextCode,
    });
    setFormCausesText("");
    setFormEventsText("");
    setFormControlsText("");
    setIsAddingRisk(true);
  };

  const handleOpenEditModal = (risk: EnterpriseRiskItem) => {
    setEditingRisk(risk);
    setFormData({ ...risk });
    setFormCausesText(risk.rootCauses.join("\n"));
    setFormEventsText(risk.potentialEvents.join("\n"));
    setFormControlsText(risk.existingControls.join("\n"));
  };

  const handleSaveRisk = () => {
    if (!formData.riskName || !formData.riskCode) return;

    const likelihood = formData.likelihood || 3;
    const impact = formData.impact || 3;
    const inherent = likelihood * impact;
    const effectiveness = formData.controlEffectiveness || "PARTIALLY_EFFECTIVE";
    const residual = calculateResidualScore(likelihood, impact, effectiveness, methodologyConfig);
    const appetiteZone = determineAppetiteZone(residual, methodologyConfig);

    const rootCauses = formCausesText
      .split("\n")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    const potentialEvents = formEventsText
      .split("\n")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);
    const existingControls = formControlsText
      .split("\n")
      .map((s) => s.trim())
      .filter((s) => s.length > 0);

    const categoryMap: Record<RiskCategory, string> = {
      FINANCIAL: "مالي وخزينة",
      OPERATIONAL: "تشغيلي وعمليات",
      STRATEGIC: "استراتيجي وحوكمة",
      COMPLIANCE: "امتثال وتنظيمي",
      CYBER_IT: "تقني وسيبراني",
      FRAUD: "احتيال ونزاهة",
    };

    const newRiskItem: EnterpriseRiskItem = {
      id: editingRisk ? editingRisk.id : `risk-${Date.now()}`,
      riskCode: formData.riskCode || `RSK-${Math.floor(100 + Math.random() * 900)}`,
      riskName: formData.riskName || "خطر بدون عنوان",
      riskDescription: formData.riskDescription || "",
      riskSource: formData.riskSource || "INTERNAL_PROCESS",
      category: formData.category || "OPERATIONAL",
      categoryAr: categoryMap[formData.category || "OPERATIONAL"] || "تشغيلي",
      department: formData.department || "الإدارة العامة",
      businessProcess: formData.businessProcess || "العمليات العامة",
      branchOrSubsidiary: formData.branchOrSubsidiary || "المركز الرئيسي",
      rootCauses: rootCauses.length > 0 ? rootCauses : ["لم تحدد أسباب بعد"],
      potentialEvents: potentialEvents.length > 0 ? potentialEvents : ["لم تحدد أحداث بعد"],
      impactFinancial: formData.impactFinancial || "أثر مالي غير محدد",
      impactOperational: formData.impactOperational || "أثر تشغيلي غير محدد",
      impactRegulatory: formData.impactRegulatory || "أثر تنظيمي غير محدد",
      impactReputational: formData.impactReputational || "أثر سمعة غير محدد",
      existingControls: existingControls.length > 0 ? existingControls : ["لا توجد ضوابط موثقة"],
      riskOwner: formData.riskOwner || "مسؤول غير محدد",
      likelihood,
      impact,
      inherentRiskScore: inherent,
      controlEffectiveness: effectiveness,
      residualRiskScore: residual,
      appetiteStatus: appetiteZone,
      kriName: formData.kriName || "مؤشر الخطر الرئيسي (KRI)",
      kriCurrentValue: formData.kriCurrentValue || "غير محدد",
      kriThreshold: formData.kriThreshold || "غير محدد",
      kriStatus: formData.kriStatus || "AMBER",
      treatmentStrategy: formData.treatmentStrategy || "MITIGATE",
      treatmentActionPlan: formData.treatmentActionPlan || "خطة المعالجة قيد الإعداد",
      treatmentOwner: formData.treatmentOwner || formData.riskOwner || "مسؤول المعالجة",
      dueDate: formData.dueDate || new Date().toISOString().split("T")[0],
      currentStatus: formData.currentStatus || "OPEN",
      supportingEvidence: formData.supportingEvidence || "مستند داعم غير مرفق",
      lastUpdatedDate: new Date().toISOString().split("T")[0],
      trend: formData.trend || "STABLE",
    };

    if (editingRisk) {
      setRisks((prev) => prev.map((r) => (r.id === editingRisk.id ? newRiskItem : r)));
      setEditingRisk(null);
    } else {
      setRisks((prev) => [newRiskItem, ...prev]);
      setIsAddingRisk(false);
    }
  };

  const handleDeleteRisk = (id: string) => {
    if (confirm("هل أنت متأكد من حذف هذا الخطر من السجل المؤسسي؟")) {
      setRisks((prev) => prev.filter((r) => r.id !== id));
      if (selectedRiskForDetails?.id === id) setSelectedRiskForDetails(null);
    }
  };

  // Helper Badge Renderers
  const renderAppetiteBadge = (zone: RiskAppetiteZone) => {
    switch (zone) {
      case "BREACHED_TOLERANCE":
        return (
          <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive text-2xs font-bold flex items-center gap-1">
            <Flame className="w-3 h-3 text-destructive" />
            تجاوز حد التحمل (حرج)
          </Badge>
        );
      case "WITHIN_TOLERANCE":
        return (
          <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning text-2xs font-bold flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-warning" />
            ضمن حد التحمل (مقبول مشروط)
          </Badge>
        );
      case "WITHIN_APPETITE":
      default:
        return (
          <Badge variant="outline" className="border-success/30 bg-success/10 text-success text-2xs font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-success" />
            ضمن شهية المخاطر (آمن)
          </Badge>
        );
    }
  };

  const renderTrendIcon = (trend: RiskTrendDirection) => {
    switch (trend) {
      case "RISING":
        return (
          <span className="flex items-center gap-1 text-destructive font-bold text-xs" title="اتجاه صاعد (متفاقم)">
            <TrendingUp className="w-3.5 h-3.5" />
            صاعد
          </span>
        );
      case "DECREASING":
        return (
          <span className="flex items-center gap-1 text-success font-bold text-xs" title="اتجاه نازل (متحسن)">
            <TrendingDown className="w-3.5 h-3.5" />
            نازل
          </span>
        );
      case "STABLE":
      default:
        return (
          <span className="flex items-center gap-1 text-muted-foreground font-bold text-xs" title="اتجاه مستقر">
            <Minus className="w-3.5 h-3.5" />
            مستقر
          </span>
        );
    }
  };

  const renderKriStatusBadge = (status: "GREEN" | "AMBER" | "RED") => {
    switch (status) {
      case "RED":
        return (
          <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive text-2xs font-bold">
            إنذار أحمر
          </Badge>
        );
      case "AMBER":
        return (
          <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning text-2xs font-bold">
            تحذير أصفر
          </Badge>
        );
      case "GREEN":
      default:
        return (
          <Badge variant="outline" className="border-success/30 bg-success/10 text-success text-2xs font-bold">
            طبيعي أخضر
          </Badge>
        );
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HERO HEADER: ENTERPRISE RISK REGISTER (ERM) */}
      {/* ========================================================================= */}
      <Card className="border-border bg-gradient-to-r from-card via-card to-primary/5 shadow-xs overflow-hidden">
        <CardHeader className="p-6 md:p-8 border-b border-border space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="outline" className="px-3.5 py-1 text-xs font-bold rounded-full border-primary/30 bg-primary/5 text-primary flex items-center gap-2">
              <ShieldAlert className="w-3.5 h-3.5 text-primary" />
              سجل المخاطر المؤسسية المركزي (Enterprise Risk Register - ERM)
            </Badge>
            <span className="text-xs font-mono text-muted-foreground">Connected with Branches & Subsidiaries</span>
          </div>

          <CardTitle className="text-2xl md:text-3xl font-black text-foreground leading-tight">
            سجل المخاطر المؤسسية المترابط ومنظومة التقييم الديناميكي ومراقبة الشهية
          </CardTitle>

          <CardDescription className="text-xs md:text-sm text-muted-foreground leading-relaxed max-w-4xl">
            سجل مركزي موحد يربط كافة المخاطر بالإدارات والعمليات والفروع والشركات التابعة، مدعوماً بـ <strong>22 حقلاً مهنياً متكاملاً</strong>، مصفوفة وخرائط حرارة 5×5 تفاعلية، تحليل الاتجاهات، متابعة مؤشرات KRI، ومحرك قابل للتخصيص الكامل للمنهجية والأوزان والحدود.
          </CardDescription>

          {/* Critical Governance Note on Dynamic Methodology */}
          <div className="p-3.5 rounded-xl border border-info/30 bg-info/5 text-info flex items-start gap-3">
            <SlidersHorizontal className="w-4 h-4 flex-shrink-0 mt-0.5" />
            <div className="space-y-0.5 text-xs leading-relaxed">
              <strong className="font-bold text-foreground block">مرونة المنهجية المؤسسية (Customizable Scoring Engine):</strong>
              <p className="text-muted-foreground text-2xs">
                المنصة لا تفرض معادلة تقييم ثابتة؛ يمكنك من خلال تبويب <strong>&quot;محرك المنهجية والأوزان&quot;</strong> تحديد صيغة احتساب فاعلية الضوابط، وتوزيع الأوزان النسبية لأبعاد الأثر (المالي، التشغيلي، التنظيمي، والسمعة)، وتعديل سقوف شهية وتحمل المخاطر بما يتطابق تماماً مع سياسة إدارة المخاطر المعتمدة في مؤسستك.
              </p>
            </div>
          </div>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4 border-t border-border">
            
            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">إجمالي المخاطر المسجلة</span>
              <div className="text-xl font-black text-foreground">{metrics.total}</div>
              <span className="text-2xs text-muted-foreground">عبر كافة الكيانات</span>
            </div>

            <div className="p-3.5 rounded-xl border border-destructive/20 bg-destructive/5 space-y-1">
              <span className="text-2xs text-destructive font-semibold block">تجاوز حدود التحمل</span>
              <div className="text-xl font-black text-destructive">{metrics.breachedTolerance}</div>
              <span className="text-2xs text-destructive font-medium">تتطلب خطط معالجة فورية</span>
            </div>

            <div className="p-3.5 rounded-xl border border-warning/20 bg-warning/5 space-y-1">
              <span className="text-2xs text-warning font-semibold block">ضمن حدود التحمل</span>
              <div className="text-xl font-black text-warning">{metrics.withinTolerance}</div>
              <span className="text-2xs text-warning font-medium">تحت المراقبة المشددة</span>
            </div>

            <div className="p-3.5 rounded-xl border border-success/20 bg-success/5 space-y-1">
              <span className="text-2xs text-success font-semibold block">ضمن شهية المخاطر</span>
              <div className="text-xl font-black text-success">{metrics.withinAppetite}</div>
              <span className="text-2xs text-success font-medium">مستوى آمن ومقبول</span>
            </div>

            <div className="p-3.5 rounded-xl border border-destructive/20 bg-destructive/5 space-y-1">
              <span className="text-2xs text-destructive font-semibold block">إنذارات مؤشرات KRI</span>
              <div className="text-xl font-black text-destructive">{metrics.kriRed}</div>
              <span className="text-2xs text-destructive font-medium">مؤشرات تجاوزت الحد الحرج</span>
            </div>

            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">مخاطر ذات اتجاه صاعد</span>
              <div className="text-xl font-black text-foreground flex items-center gap-1">
                <TrendingUp className="w-4 h-4 text-destructive" />
                {metrics.risingTrend}
              </div>
              <span className="text-2xs text-muted-foreground">تتطلب مراجعة ضوابطها</span>
            </div>

          </div>
        </CardHeader>

        {/* Sub-Tabs Navigation */}
        <div className="px-6 py-3 bg-muted/20 border-b border-border">
          <Tabs value={activeSubTab} onValueChange={setActiveSubTab} className="w-full">
            <TabsList className="bg-muted/50 p-1 rounded-xl h-auto flex flex-wrap gap-1">
              
              <TabsTrigger
                value="register"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-4 py-2 transition-all flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5" />
                سجل المخاطر المركزي (22 حقلاً)
              </TabsTrigger>

              <TabsTrigger
                value="heatmap"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-4 py-2 transition-all flex items-center gap-1.5"
              >
                <Flame className="w-3.5 h-3.5" />
                مصفوفة وخرائط الحرارة 5×5
              </TabsTrigger>

              <TabsTrigger
                value="methodology"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-4 py-2 transition-all flex items-center gap-1.5"
              >
                <Sliders className="w-3.5 h-3.5" />
                محرك المنهجية والأوزان والحدود
              </TabsTrigger>

              <TabsTrigger
                value="kri-trends"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-4 py-2 transition-all flex items-center gap-1.5"
              >
                <Activity className="w-3.5 h-3.5" />
                مؤشرات KRI والاتجاهات والتنبيهات
              </TabsTrigger>

              <TabsTrigger
                value="treatment"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-4 py-2 transition-all flex items-center gap-1.5"
              >
                <CheckCircle2 className="w-3.5 h-3.5" />
                خطط المعالجة ومتابعة الإجراءات
              </TabsTrigger>

            </TabsList>
          </Tabs>
        </div>
      </Card>

      {/* ========================================================================= */}
      {/* 2. SUB-TAB 1: CENTRAL RISK REGISTER (22 FIELDS TABLE & CARDS) */}
      {/* ========================================================================= */}
      {activeSubTab === "register" && (
        <div className="space-y-6">
          
          {/* Action Bar & Filters */}
          <div className="p-4 rounded-xl border border-border bg-card/60 space-y-3">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              
              {/* Search Bar */}
              <div className="relative w-full md:w-96">
                <Search className="w-4 h-4 absolute right-3 top-3 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="بحث بكود الخطر، الاسم، الإدارة، العملية، المالك..."
                  className="pr-9 h-10 text-xs rounded-xl"
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2 w-full md:w-auto justify-end">
                <Button
                  onClick={handleOpenAddModal}
                  className="gap-2 h-10 rounded-xl text-xs font-bold bg-primary text-primary-foreground"
                >
                  <Plus className="w-4 h-4" />
                  تسجيل خطر مؤسسي جديد
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.print()}
                  className="h-10 text-xs gap-1.5 rounded-xl border-border"
                >
                  <Printer className="w-4 h-4" />
                  طباعة السجل
                </Button>
              </div>
            </div>

            {/* Filter Dropdowns */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2 pt-2 border-t border-border">
              
              {/* Category Filter */}
              <div>
                <label className="text-2xs font-bold text-muted-foreground block mb-1">تصنيف الخطر:</label>
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2.5 text-foreground focus:outline-hidden"
                >
                  <option value="ALL">جميع التصنيفات</option>
                  <option value="FINANCIAL">مالي وخزينة</option>
                  <option value="OPERATIONAL">تشغيلي وعمليات</option>
                  <option value="STRATEGIC">استراتيجي وحوكمة</option>
                  <option value="COMPLIANCE">امتثال وتنظيمي</option>
                  <option value="CYBER_IT">تقني وسيبراني</option>
                  <option value="FRAUD">احتيال ونزاهة</option>
                </select>
              </div>

              {/* Branch / Subsidiary Filter */}
              <div>
                <label className="text-2xs font-bold text-muted-foreground block mb-1">الفرع أو الشركة التابعة:</label>
                <select
                  value={subsidiaryFilter}
                  onChange={(e) => setSubsidiaryFilter(e.target.value)}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2.5 text-foreground focus:outline-hidden"
                >
                  <option value="ALL">كافة الفروع والشركات التابعة</option>
                  {uniqueSubsidiaries.map((sub) => (
                    <option key={sub} value={sub}>
                      {sub}
                    </option>
                  ))}
                </select>
              </div>

              {/* Appetite Zone Filter */}
              <div>
                <label className="text-2xs font-bold text-muted-foreground block mb-1">نطاق شهية المخاطر:</label>
                <select
                  value={appetiteFilter}
                  onChange={(e) => setAppetiteFilter(e.target.value)}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2.5 text-foreground focus:outline-hidden"
                >
                  <option value="ALL">كافة النطاقات</option>
                  <option value="BREACHED_TOLERANCE">تجاوز حد التحمل (حرج - أحمر)</option>
                  <option value="WITHIN_TOLERANCE">ضمن حد التحمل (أصفر)</option>
                  <option value="WITHIN_APPETITE">ضمن الشهية المعتمدة (أخضر)</option>
                </select>
              </div>

              {/* Trend Filter */}
              <div>
                <label className="text-2xs font-bold text-muted-foreground block mb-1">اتجاه الخطر (Trend):</label>
                <select
                  value={trendFilter}
                  onChange={(e) => setTrendFilter(e.target.value)}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2.5 text-foreground focus:outline-hidden"
                >
                  <option value="ALL">كافة الاتجاهات</option>
                  <option value="RISING">اتجاه صاعد ↗</option>
                  <option value="STABLE">اتجاه مستقر →</option>
                  <option value="DECREASING">اتجاه نازل ↘</option>
                </select>
              </div>

            </div>

            {/* Active Cell Filter Notice */}
            {selectedHeatmapCell && (
              <div className="flex items-center justify-between p-2 rounded-lg bg-primary/10 border border-primary/20 text-xs text-primary">
                <span>
                  تم تصفية السجل بحسب خلية خريطة الحرارة (احتمالية: {selectedHeatmapCell.likelihood} × أثر: {selectedHeatmapCell.impact})
                </span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => setSelectedHeatmapCell(null)}
                  className="h-6 text-2xs font-bold text-primary hover:bg-primary/20"
                >
                  إلغاء تصفية الخلية ✕
                </Button>
              </div>
            )}
          </div>

          {/* Risks Table View */}
          <Card className="border-border shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-muted/40 border-b border-border text-muted-foreground font-bold text-right">
                    <th className="p-3.5 font-bold">كود واسم الخطر</th>
                    <th className="p-3.5 font-bold">الإدارة والفرع / الشركة</th>
                    <th className="p-3.5 font-bold text-center">الخطر الكامن</th>
                    <th className="p-3.5 font-bold text-center">فاعلية الضوابط</th>
                    <th className="p-3.5 font-bold text-center">الخطر المتبقي</th>
                    <th className="p-3.5 font-bold text-center">شهية المخاطر</th>
                    <th className="p-3.5 font-bold text-center">الاتجاه</th>
                    <th className="p-3.5 font-bold">مؤشر KRI</th>
                    <th className="p-3.5 font-bold">مالك الخطر والمعالجة</th>
                    <th className="p-3.5 font-bold text-center">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredRisks.length === 0 ? (
                    <tr>
                      <td colSpan={10} className="p-8 text-center text-muted-foreground">
                        لا توجد مخاطر مطابقة لشروط البحث والتصفية المحددة.
                      </td>
                    </tr>
                  ) : (
                    filteredRisks.map((risk) => (
                      <tr key={risk.id} className="hover:bg-muted/20 transition-colors">
                        
                        {/* 1 & 2. Code & Name */}
                        <td className="p-3.5 align-top">
                          <div className="space-y-1 max-w-xs">
                            <div className="flex items-center gap-1.5">
                              <span className="font-mono font-bold text-2xs text-primary px-1.5 py-0.5 rounded-sm bg-primary/10">
                                {risk.riskCode}
                              </span>
                              <Badge variant="outline" className="text-3xs font-normal border-border">
                                {risk.categoryAr}
                              </Badge>
                            </div>
                            <div className="font-bold text-foreground line-clamp-2">
                              {risk.riskName}
                            </div>
                            <p className="text-2xs text-muted-foreground line-clamp-2">
                              {risk.riskDescription}
                            </p>
                          </div>
                        </td>

                        {/* 4. Dept & Branch */}
                        <td className="p-3.5 align-top">
                          <div className="space-y-1 text-2xs max-w-xs">
                            <div className="font-semibold text-foreground flex items-center gap-1">
                              <Building2 className="w-3 h-3 text-muted-foreground" />
                              {risk.department}
                            </div>
                            <div className="text-muted-foreground">
                              {risk.businessProcess}
                            </div>
                            <div className="text-3xs text-primary font-medium">
                              {risk.branchOrSubsidiary}
                            </div>
                          </div>
                        </td>

                        {/* 10, 11, 12. Inherent Risk */}
                        <td className="p-3.5 align-top text-center">
                          <div className="inline-block p-1.5 rounded-lg border border-border bg-card text-center space-y-0.5">
                            <div className="text-sm font-black text-foreground">
                              {risk.inherentRiskScore}
                            </div>
                            <div className="text-3xs text-muted-foreground">
                              (ح:{risk.likelihood} × أ:{risk.impact})
                            </div>
                          </div>
                        </td>

                        {/* 13. Control Effectiveness */}
                        <td className="p-3.5 align-top text-center">
                          <Badge
                            variant="outline"
                            className={`text-3xs font-bold ${
                              risk.controlEffectiveness === "EFFECTIVE"
                                ? "border-success/30 bg-success/10 text-success"
                                : risk.controlEffectiveness === "PARTIALLY_EFFECTIVE"
                                ? "border-warning/30 bg-warning/10 text-warning"
                                : "border-destructive/30 bg-destructive/10 text-destructive"
                            }`}
                          >
                            {risk.controlEffectiveness === "EFFECTIVE" && "فعالة"}
                            {risk.controlEffectiveness === "PARTIALLY_EFFECTIVE" && "فعالة جزئياً"}
                            {risk.controlEffectiveness === "INEFFECTIVE" && "غير فعالة"}
                          </Badge>
                        </td>

                        {/* 14. Residual Risk Score */}
                        <td className="p-3.5 align-top text-center">
                          <div
                            className={`inline-block px-2.5 py-1.5 rounded-lg border font-black text-sm ${
                              risk.residualRiskScore > methodologyConfig.toleranceThreshold
                                ? "border-destructive/30 bg-destructive/10 text-destructive"
                                : risk.residualRiskScore > methodologyConfig.appetiteThreshold
                                ? "border-warning/30 bg-warning/10 text-warning"
                                : "border-success/30 bg-success/10 text-success"
                            }`}
                          >
                            {risk.residualRiskScore} / 25
                          </div>
                        </td>

                        {/* 15. Appetite Status */}
                        <td className="p-3.5 align-top text-center">
                          {renderAppetiteBadge(risk.appetiteStatus)}
                        </td>

                        {/* Trend */}
                        <td className="p-3.5 align-top text-center">
                          {renderTrendIcon(risk.trend)}
                        </td>

                        {/* 16. KRI Indicator */}
                        <td className="p-3.5 align-top">
                          <div className="space-y-1 text-2xs max-w-xs">
                            <div className="font-semibold text-foreground line-clamp-1">
                              {risk.kriName}
                            </div>
                            <div className="flex items-center gap-1.5">
                              {renderKriStatusBadge(risk.kriStatus)}
                              <span className="text-3xs text-muted-foreground">
                                {risk.kriCurrentValue}
                              </span>
                            </div>
                          </div>
                        </td>

                        {/* 9, 18, 19. Owner & Due Date */}
                        <td className="p-3.5 align-top">
                          <div className="space-y-1 text-2xs">
                            <div className="font-semibold text-foreground">
                              {risk.riskOwner}
                            </div>
                            <div className="text-3xs text-muted-foreground flex items-center gap-1">
                              <Clock className="w-3 h-3" />
                              الاستحقاق: {risk.dueDate}
                            </div>
                            <Badge variant="outline" className="text-3xs border-border">
                              {risk.currentStatus}
                            </Badge>
                          </div>
                        </td>

                        {/* Actions */}
                        <td className="p-3.5 align-top text-center">
                          <div className="flex items-center justify-center gap-1">
                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => setSelectedRiskForDetails(risk)}
                              className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                              title="عرض كافة الحقول الـ 22"
                            >
                              <Eye className="w-4 h-4" />
                            </Button>

                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleOpenEditModal(risk)}
                              className="h-8 w-8 p-0 text-muted-foreground hover:text-foreground"
                              title="تعديل الخطر"
                            >
                              <Edit3 className="w-4 h-4" />
                            </Button>

                            <Button
                              size="sm"
                              variant="ghost"
                              onClick={() => handleDeleteRisk(risk.id)}
                              className="h-8 w-8 p-0 text-muted-foreground hover:text-destructive"
                              title="حذف الخطر"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </td>

                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. SUB-TAB 2: 5x5 RISK HEATMAP & MATRIX */}
      {/* ========================================================================= */}
      {activeSubTab === "heatmap" && (
        <div className="space-y-6">
          
          {/* Heatmap Control & Toggle */}
          <div className="p-4 rounded-xl border border-border bg-card/60 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-foreground">
                مصفوفة المخاطر المؤسسية 5×5 (Risk Matrix & Heatmap)
              </h3>
              <p className="text-xs text-muted-foreground">
                يمكنك التبديل بين خريطة الخطر الكامن (Inherent) والخطر المتبقي بعد الضوابط (Residual). انقر على أي خلية لتصفية المخاطر الواقعة فيها فوراً.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={heatmapMode === "inherent" ? "default" : "outline"}
                onClick={() => {
                  setHeatmapMode("inherent");
                  setSelectedHeatmapCell(null);
                }}
                className="text-xs font-bold rounded-lg"
              >
                الخطر الكامن (Inherent)
              </Button>

              <Button
                size="sm"
                variant={heatmapMode === "residual" ? "default" : "outline"}
                onClick={() => {
                  setHeatmapMode("residual");
                  setSelectedHeatmapCell(null);
                }}
                className="text-xs font-bold rounded-lg"
              >
                الخطر المتبقي (Residual)
              </Button>
            </div>
          </div>

          {/* 5x5 Heatmap Matrix Grid */}
          <Card className="border-border p-6 shadow-xs">
            <div className="max-w-4xl mx-auto space-y-4">
              
              {/* Top Axis Label: Impact */}
              <div className="text-center">
                <span className="text-xs font-bold text-primary uppercase tracking-wider">
                  الأثر (Impact) → من 1 (طفيف) إلى 5 (كارثي)
                </span>
              </div>

              {/* Grid with Left Axis: Likelihood */}
              <div className="flex items-stretch gap-4">
                
                {/* Likelihood Vertical Label */}
                <div className="flex items-center justify-center writing-mode-vertical rotate-180 text-xs font-bold text-primary uppercase tracking-wider">
                  الاحتمالية (Likelihood) ↑
                </div>

                {/* 5x5 Matrix */}
                <div className="flex-1 space-y-2">
                  {[5, 4, 3, 2, 1].map((likelihood) => (
                    <div key={likelihood} className="flex items-center gap-2">
                      <span className="w-6 text-center text-xs font-bold text-muted-foreground">
                        {likelihood}
                      </span>

                      <div className="grid grid-cols-5 gap-2 flex-1">
                        {[1, 2, 3, 4, 5].map((impact) => {
                          const cellScore = likelihood * impact;
                          
                          // Determine matching risks
                          const cellRisks = risks.filter((r) => {
                            if (heatmapMode === "residual") {
                              const calculatedImpact = Math.min(5, Math.max(1, Math.ceil(r.residualRiskScore / 5)));
                              return r.likelihood === likelihood && calculatedImpact === impact;
                            } else {
                              return r.likelihood === likelihood && r.impact === impact;
                            }
                          });

                          // Cell color based on score
                          const isHigh = cellScore >= 15;
                          const isMedium = cellScore >= 8 && cellScore < 15;
                          const isSelected =
                            selectedHeatmapCell?.likelihood === likelihood &&
                            selectedHeatmapCell?.impact === impact;

                          return (
                            <button
                              key={impact}
                              type="button"
                              onClick={() => {
                                if (isSelected) {
                                  setSelectedHeatmapCell(null);
                                } else {
                                  setSelectedHeatmapCell({ likelihood, impact });
                                }
                              }}
                              className={`h-20 p-2 rounded-xl border text-center flex flex-col items-center justify-between transition-all cursor-pointer ${
                                isSelected
                                  ? "ring-2 ring-primary scale-105 shadow-md"
                                  : "hover:scale-[1.02]"
                              } ${
                                isHigh
                                  ? "border-destructive/30 bg-destructive/15 text-destructive"
                                  : isMedium
                                  ? "border-warning/30 bg-warning/15 text-warning"
                                  : "border-success/30 bg-success/15 text-success"
                              }`}
                            >
                              <div className="w-full flex items-center justify-between text-2xs font-bold">
                                <span>{cellScore}</span>
                                <span className="text-3xs opacity-75">{likelihood}×{impact}</span>
                              </div>

                              <div className="my-auto">
                                {cellRisks.length > 0 ? (
                                  <Badge
                                    variant="outline"
                                    className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                                      isHigh
                                        ? "border-destructive text-destructive bg-destructive/20"
                                        : isMedium
                                        ? "border-warning text-warning bg-warning/20"
                                        : "border-success text-success bg-success/20"
                                    }`}
                                  >
                                    {cellRisks.length} {cellRisks.length === 1 ? "خطر" : "مخاطر"}
                                  </Badge>
                                ) : (
                                  <span className="text-2xs opacity-40">-</span>
                                )}
                              </div>

                              <span className="text-3xs font-semibold">
                                {isHigh ? "حرج / مرتفع" : isMedium ? "متوسط" : "منخفض"}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ))}

                  {/* Impact Numbers Bar */}
                  <div className="flex items-center gap-2 pt-2">
                    <span className="w-6"></span>
                    <div className="grid grid-cols-5 gap-2 flex-1 text-center">
                      {[1, 2, 3, 4, 5].map((i) => (
                        <span key={i} className="text-xs font-bold text-muted-foreground">
                          {i}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* Heatmap Legend */}
              <div className="flex flex-wrap items-center justify-center gap-6 pt-4 border-t border-border text-xs">
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-destructive/40 border border-destructive"></span>
                  <span className="text-muted-foreground">خطر حرج / غير مقبول (15 - 25)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-warning/40 border border-warning"></span>
                  <span className="text-muted-foreground">خطر متوسط / ضمن حد التحمل (8 - 14)</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-full bg-success/40 border border-success"></span>
                  <span className="text-muted-foreground">خطر منخفض / ضمن الشهية (1 - 7)</span>
                </div>
              </div>

            </div>
          </Card>

          {/* Drilldown List for Selected Cell */}
          {selectedHeatmapCell && (
            <Card className="border-border p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-foreground">
                    المخاطر الواقعة في الخلية المحددة: احتمالية {selectedHeatmapCell.likelihood} × أثر {selectedHeatmapCell.impact} (الدرجة: {selectedHeatmapCell.likelihood * selectedHeatmapCell.impact})
                  </h4>
                  <p className="text-xs text-muted-foreground">
                    تفاصيل المخاطر المنطبقة على هذه النقطة في خريطة الحرارة الحالية ({heatmapMode === "residual" ? "الخطر المتبقي" : "الخطر الكامن"}).
                  </p>
                </div>

                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => setSelectedHeatmapCell(null)}
                  className="text-xs"
                >
                  إلغاء التحديد
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {filteredRisks.map((risk) => (
                  <div
                    key={risk.id}
                    className="p-4 rounded-xl border border-border bg-card/60 space-y-2 hover:border-primary/40 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-primary">
                        {risk.riskCode}
                      </span>
                      {renderAppetiteBadge(risk.appetiteStatus)}
                    </div>
                    <h5 className="text-xs font-bold text-foreground">{risk.riskName}</h5>
                    <p className="text-2xs text-muted-foreground line-clamp-2">{risk.riskDescription}</p>
                    <div className="flex items-center justify-between text-2xs pt-2 border-t border-border">
                      <span className="text-muted-foreground">المالك: {risk.riskOwner}</span>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => setSelectedRiskForDetails(risk)}
                        className="h-6 text-2xs text-primary"
                      >
                        عرض التفاصيل
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. SUB-TAB 3: CUSTOMIZABLE METHODOLOGY & WEIGHTS ENGINE */}
      {/* ========================================================================= */}
      {activeSubTab === "methodology" && (
        <div className="space-y-6">
          
          <Card className="border-border shadow-xs">
            <CardHeader className="p-6 border-b border-border space-y-2">
              <Badge variant="outline" className="w-fit border-primary/30 bg-primary/5 text-primary text-2xs font-bold">
                محرك التقييم القابل للتخصيص الكامل (Methodology Customization Engine)
              </Badge>
              <CardTitle className="text-xl font-black text-foreground">
                تحديد صيغة التقييم، وأوزان معايير الأثر، وسقوف شهية وتحمل المخاطر
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground leading-relaxed">
                تتيح المنصة للمؤسسة ضبط النموذج الرياضي المستخدم في تخفيض الخطر الكامن بفعل الضوابط، وتحديد الوزن النسبي لكل بُعد من أبعاد الأثر الأربعة، وضبط حدود شهية المخاطر وسقف التحمل بما يتوافق مع الإطار المعتمد لدى مجلس الإدارة ولجنة المراجعة.
              </CardDescription>

              {methodologyFeedback && (
                <div className="p-3 rounded-lg bg-success/10 border border-success/30 text-success text-xs font-bold flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4" />
                  {methodologyFeedback}
                </div>
              )}
            </CardHeader>

            <CardContent className="p-6 space-y-6">
              
              {/* Formula Selection */}
              <div className="space-y-3">
                <label className="text-xs font-bold text-foreground block">
                  ١. اختيار صيغة احتساب فاعلية الضوابط والخطر المتبقي:
                </label>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  
                  <div
                    onClick={() =>
                      setMethodologyConfig({
                        ...methodologyConfig,
                        scoringFormula: "MULTIPLICATIVE_PERCENT",
                        formulaTitleAr: "معادلة فاعلية الضوابط النسبية (COSO Multiplicative Mitigation)",
                      })
                    }
                    className={`p-4 rounded-xl border text-right cursor-pointer transition-all space-y-2 ${
                      methodologyConfig.scoringFormula === "MULTIPLICATIVE_PERCENT"
                        ? "border-primary bg-primary/5 shadow-xs"
                        : "border-border hover:bg-muted/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-foreground">النسبة المئوية التخفيفية (COSO)</span>
                      {methodologyConfig.scoringFormula === "MULTIPLICATIVE_PERCENT" && (
                        <Check className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <p className="text-2xs text-muted-foreground leading-relaxed">
                      الضوابط الفعالة تخفض الخطر الكامن بنسبة 50%، الفعالة جزئياً بنسبة 25%، وغير الفعالة بنسبة 0%.
                    </p>
                    <code className="text-3xs block font-mono text-primary bg-primary/10 p-1 rounded-sm">
                      Residual = Inherent × (1 - Mitigation%)
                    </code>
                  </div>

                  <div
                    onClick={() =>
                      setMethodologyConfig({
                        ...methodologyConfig,
                        scoringFormula: "SUBTRACTIVE_LEVEL",
                        formulaTitleAr: "معادلة الخصم النقطي المباشر (Direct Point Reduction)",
                      })
                    }
                    className={`p-4 rounded-xl border text-right cursor-pointer transition-all space-y-2 ${
                      methodologyConfig.scoringFormula === "SUBTRACTIVE_LEVEL"
                        ? "border-primary bg-primary/5 shadow-xs"
                        : "border-border hover:bg-muted/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-foreground">الخصم النقطي المباشر</span>
                      {methodologyConfig.scoringFormula === "SUBTRACTIVE_LEVEL" && (
                        <Check className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <p className="text-2xs text-muted-foreground leading-relaxed">
                      الضوابط الفعالة تخصم 6 درجات مباشرة من الخطر الكامن، الفعالة جزئياً تخصم 3 درجات.
                    </p>
                    <code className="text-3xs block font-mono text-primary bg-primary/10 p-1 rounded-sm">
                      Residual = Inherent - PointsReduction
                    </code>
                  </div>

                  <div
                    onClick={() =>
                      setMethodologyConfig({
                        ...methodologyConfig,
                        scoringFormula: "WEIGHTED_MULTI_CRITERIA",
                        formulaTitleAr: "معادلة الأوزان المركبة (Weighted Multi-Criteria Assessment)",
                      })
                    }
                    className={`p-4 rounded-xl border text-right cursor-pointer transition-all space-y-2 ${
                      methodologyConfig.scoringFormula === "WEIGHTED_MULTI_CRITERIA"
                        ? "border-primary bg-primary/5 shadow-xs"
                        : "border-border hover:bg-muted/30"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-foreground">المعايير الموزونة المركبة</span>
                      {methodologyConfig.scoringFormula === "WEIGHTED_MULTI_CRITERIA" && (
                        <Check className="w-4 h-4 text-primary" />
                      )}
                    </div>
                    <p className="text-2xs text-muted-foreground leading-relaxed">
                      تخفيض مشدد وفق أوزان الأثر المالي والتشغيلي والتنظيمي والسمعة المحددة أدناه.
                    </p>
                    <code className="text-3xs block font-mono text-primary bg-primary/10 p-1 rounded-sm">
                      Residual = Inherent × CompositeWeightsFactor
                    </code>
                  </div>

                </div>
              </div>

              {/* 4 Impact Dimensions Weights */}
              <div className="space-y-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-foreground">
                    ٢. الأوزان النسبية لمعايير الأثر الأربعة (يجب أن يكون المجموع 100%):
                  </label>
                  <span
                    className={`text-xs font-mono font-bold ${
                      methodologyConfig.financialImpactWeight +
                        methodologyConfig.operationalImpactWeight +
                        methodologyConfig.regulatoryImpactWeight +
                        methodologyConfig.reputationalImpactWeight ===
                      100
                        ? "text-success"
                        : "text-destructive"
                    }`}
                  >
                    المجموع:{" "}
                    {methodologyConfig.financialImpactWeight +
                      methodologyConfig.operationalImpactWeight +
                      methodologyConfig.regulatoryImpactWeight +
                      methodologyConfig.reputationalImpactWeight}
                    %
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  
                  <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-2">
                    <span className="text-2xs font-bold text-foreground block">الأثر المالي (Financial)</span>
                    <Input
                      type="number"
                      min={0}
                      max={100}
                      value={methodologyConfig.financialImpactWeight}
                      onChange={(e) =>
                        setMethodologyConfig({
                          ...methodologyConfig,
                          financialImpactWeight: parseInt(e.target.value, 10) || 0,
                        })
                      }
                      className="text-xs h-9"
                    />
                    <span className="text-3xs text-muted-foreground block">خسائر الميزانية والإيرادات</span>
                  </div>

                  <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-2">
                    <span className="text-2xs font-bold text-foreground block">الأثر التشغيلي (Operational)</span>
                    <Input
                      type="number"
                      min={0}
                      max={100}
                      value={methodologyConfig.operationalImpactWeight}
                      onChange={(e) =>
                        setMethodologyConfig({
                          ...methodologyConfig,
                          operationalImpactWeight: parseInt(e.target.value, 10) || 0,
                        })
                      }
                      className="text-xs h-9"
                    />
                    <span className="text-3xs text-muted-foreground block">تعطل العمليات وسلاسل الإمداد</span>
                  </div>

                  <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-2">
                    <span className="text-2xs font-bold text-foreground block">الأثر التنظيمي والامتثال (Regulatory)</span>
                    <Input
                      type="number"
                      min={0}
                      max={100}
                      value={methodologyConfig.regulatoryImpactWeight}
                      onChange={(e) =>
                        setMethodologyConfig({
                          ...methodologyConfig,
                          regulatoryImpactWeight: parseInt(e.target.value, 10) || 0,
                        })
                      }
                      className="text-xs h-9"
                    />
                    <span className="text-3xs text-muted-foreground block">الغرامات والعقوبات النظامية</span>
                  </div>

                  <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-2">
                    <span className="text-2xs font-bold text-foreground block">أثر السمعة (Reputational)</span>
                    <Input
                      type="number"
                      min={0}
                      max={100}
                      value={methodologyConfig.reputationalImpactWeight}
                      onChange={(e) =>
                        setMethodologyConfig({
                          ...methodologyConfig,
                          reputationalImpactWeight: parseInt(e.target.value, 10) || 0,
                        })
                      }
                      className="text-xs h-9"
                    />
                    <span className="text-3xs text-muted-foreground block">ثقة العملاء والمستثمرين</span>
                  </div>

                </div>
              </div>

              {/* Thresholds Setup */}
              <div className="space-y-4 pt-4 border-t border-border">
                <label className="text-xs font-bold text-foreground block">
                  ٣. حدود وسقوف شهية وتحمل المخاطر المعتمدة (Thresholds):
                </label>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  
                  <div className="p-3.5 rounded-xl border border-success/30 bg-success/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-success">سقف شهية المخاطر (Appetite)</span>
                      <span className="text-xs font-bold text-success">≤ {methodologyConfig.appetiteThreshold}</span>
                    </div>
                    <Input
                      type="number"
                      min={1}
                      max={24}
                      value={methodologyConfig.appetiteThreshold}
                      onChange={(e) =>
                        setMethodologyConfig({
                          ...methodologyConfig,
                          appetiteThreshold: parseInt(e.target.value, 10) || 8,
                        })
                      }
                      className="text-xs h-9"
                    />
                    <span className="text-3xs text-muted-foreground block">
                      أي خطر بدرجة متبقية أقل من أو تساوي هذا الحد يُصنف آمنًا (أخضر).
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl border border-warning/30 bg-warning/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-warning">سقف حد التحمل (Tolerance)</span>
                      <span className="text-xs font-bold text-warning">≤ {methodologyConfig.toleranceThreshold}</span>
                    </div>
                    <Input
                      type="number"
                      min={methodologyConfig.appetiteThreshold + 1}
                      max={25}
                      value={methodologyConfig.toleranceThreshold}
                      onChange={(e) =>
                        setMethodologyConfig({
                          ...methodologyConfig,
                          toleranceThreshold: parseInt(e.target.value, 10) || 15,
                        })
                      }
                      className="text-xs h-9"
                    />
                    <span className="text-3xs text-muted-foreground block">
                      المخاطر بين الشهية وحد التحمل تُصنف مقبولة مشروطة (أصفر).
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl border border-destructive/30 bg-destructive/5 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-destructive">حد الخطر الحرج (Critical)</span>
                      <span className="text-xs font-bold text-destructive">&gt; {methodologyConfig.toleranceThreshold}</span>
                    </div>
                    <Input
                      type="number"
                      min={methodologyConfig.toleranceThreshold}
                      max={25}
                      value={methodologyConfig.criticalThreshold}
                      onChange={(e) =>
                        setMethodologyConfig({
                          ...methodologyConfig,
                          criticalThreshold: parseInt(e.target.value, 10) || 20,
                        })
                      }
                      className="text-xs h-9"
                    />
                    <span className="text-3xs text-muted-foreground block">
                      أي خطر يتجاوز سقف التحمل يُصنف فوراً كخطر حرج يوجب التصعيد لمجلس الإدارة.
                    </span>
                  </div>

                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-end gap-3 pt-4 border-t border-border">
                <Button
                  variant="outline"
                  onClick={handleResetMethodology}
                  className="text-xs rounded-xl"
                >
                  استعادة الإعدادات الافتراضية
                </Button>

                <Button
                  onClick={handleApplyMethodology}
                  className="text-xs font-bold bg-primary text-primary-foreground rounded-xl gap-2"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  تطبيق المنهجية وإعادة احتساب سجل المخاطر فوراً
                </Button>
              </div>

            </CardContent>
          </Card>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. SUB-TAB 4: KRI, TREND ANALYSIS & BREACH ALERTS */}
      {/* ========================================================================= */}
      {activeSubTab === "kri-trends" && (
        <div className="space-y-6">
          
          {/* Active Tolerance Breach Alerts */}
          <Card className="border-destructive/30 bg-destructive/5 shadow-xs">
            <CardHeader className="p-5 border-b border-destructive/20 space-y-1">
              <div className="flex items-center gap-2 text-destructive font-black text-sm">
                <AlertTriangle className="w-4 h-4" />
                مركز تنبيهات تجاوز الحدود وشهية المخاطر (Active Breach Alerts)
              </div>
              <CardDescription className="text-xs text-muted-foreground">
                المخاطر التي تجاوزت سقف التحمل المعتمد من مجلس الإدارة أو التي سجلت مؤشرات KRI حرجة (تتطلب تدخلاً عاجلاً):
              </CardDescription>
            </CardHeader>
            <CardContent className="p-5 space-y-3">
              {risks.filter(
                (r) => r.appetiteStatus === "BREACHED_TOLERANCE" || r.kriStatus === "RED"
              ).length === 0 ? (
                <div className="text-xs text-muted-foreground text-center py-4">
                  لا توجد مخاطر متجاوزة لحدود التحمل حالياً. جميع المخاطر ضمن النطاقات المعتمدة.
                </div>
              ) : (
                risks
                  .filter(
                    (r) => r.appetiteStatus === "BREACHED_TOLERANCE" || r.kriStatus === "RED"
                  )
                  .map((alertRisk) => (
                    <div
                      key={alertRisk.id}
                      className="p-3.5 rounded-xl border border-destructive/20 bg-card flex flex-col md:flex-row items-start md:items-center justify-between gap-3"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-2xs font-bold text-destructive px-1.5 py-0.5 rounded-sm bg-destructive/10">
                            {alertRisk.riskCode}
                          </span>
                          <span className="text-xs font-bold text-foreground">
                            {alertRisk.riskName}
                          </span>
                        </div>
                        <p className="text-2xs text-muted-foreground">
                          {alertRisk.department} | {alertRisk.branchOrSubsidiary}
                        </p>
                        <div className="text-2xs text-destructive flex items-center gap-2 font-medium">
                          <span>الخطر المتبقي: {alertRisk.residualRiskScore} / 25</span>
                          <span>•</span>
                          <span>مؤشر KRI: {alertRisk.kriCurrentValue} (الحد: {alertRisk.kriThreshold})</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end md:self-center">
                        <Badge variant="outline" className="border-destructive/30 text-destructive text-2xs">
                          {alertRisk.currentStatus}
                        </Badge>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setSelectedRiskForDetails(alertRisk)}
                          className="h-8 text-2xs"
                        >
                          فحص الخطة
                        </Button>
                      </div>
                    </div>
                  ))
              )}
            </CardContent>
          </Card>

          {/* KRI Gauges and Cards */}
          <div className="space-y-3">
            <h3 className="text-sm font-bold text-foreground">
              لوحة متابعة مؤشرات المخاطر الرئيسية (KRI Dashboard)
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {risks.map((risk) => (
                <Card key={risk.id} className="border-border p-4 space-y-3 hover:border-primary/40 transition-colors">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-2xs font-bold text-primary">
                      {risk.riskCode}
                    </span>
                    {renderKriStatusBadge(risk.kriStatus)}
                  </div>

                  <div>
                    <h5 className="text-xs font-bold text-foreground line-clamp-1">
                      {risk.kriName}
                    </h5>
                    <p className="text-2xs text-muted-foreground mt-0.5">
                      مرتبط بـ: {risk.riskName}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-lg border border-border bg-muted/20 space-y-1 text-2xs">
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">القيمة الحالية:</span>
                      <span className="font-bold text-foreground">{risk.kriCurrentValue}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-muted-foreground">الحد المعتمد:</span>
                      <span className="font-semibold text-muted-foreground">{risk.kriThreshold}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-2xs pt-2 border-t border-border">
                    <span className="text-muted-foreground">المسؤول: {risk.riskOwner}</span>
                    <span className="text-3xs text-muted-foreground">تحديث: {risk.lastUpdatedDate}</span>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          {/* Trend Analysis Section */}
          <div className="p-5 rounded-xl border border-border bg-card space-y-4">
            <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-primary" />
              تحليل اتجاهات المخاطر (Risk Trend Analysis)
            </h3>
            <p className="text-xs text-muted-foreground">
              تتبع مسار المخاطر مقارنة بالفترات السابقة لتحديد ما إذا كانت الضوابط الموضوعة تسهم فعلياً في خفض الخطر أو أن الخطر في تصاعد مستمر:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              
              <div className="p-4 rounded-xl border border-destructive/20 bg-destructive/5 space-y-2">
                <div className="flex items-center justify-between text-destructive font-bold text-xs">
                  <span>المخاطر ذات الاتجاه الصاعد ↗</span>
                  <span>{risks.filter((r) => r.trend === "RISING").length} مخاطر</span>
                </div>
                <p className="text-2xs text-muted-foreground leading-relaxed">
                  مخاطر تتنامى احتمالية وقوعها أو يتفاقم أثرها نتيجة عوامل خارجية أو تراجع فاعلية الضوابط، وتستوجب مراجعة فورية من لجنة المراجعة.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-border bg-muted/20 space-y-2">
                <div className="flex items-center justify-between text-foreground font-bold text-xs">
                  <span>المخاطر المستقرة →</span>
                  <span>{risks.filter((r) => r.trend === "STABLE").length} مخاطر</span>
                </div>
                <p className="text-2xs text-muted-foreground leading-relaxed">
                  مخاطر تحت السيطرة التشغيلية وضمن المستويات المتوقعة، تخضع لمتابعة مؤشرات KRI بشكل ربع سنوي.
                </p>
              </div>

              <div className="p-4 rounded-xl border border-success/20 bg-success/5 space-y-2">
                <div className="flex items-center justify-between text-success font-bold text-xs">
                  <span>المخاطر ذات الاتجاه المتراجع ↘</span>
                  <span>{risks.filter((r) => r.trend === "DECREASING").length} مخاطر</span>
                </div>
                <p className="text-2xs text-muted-foreground leading-relaxed">
                  مخاطر استجابت لإجراءات المعالجة وتطبيق الضوابط الذكية وحققت انخفاضاً ملموساً في درجاتها المتبقية.
                </p>
              </div>

            </div>
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. SUB-TAB 5: RISK TREATMENT & ACTION PLANS */}
      {/* ========================================================================= */}
      {activeSubTab === "treatment" && (
        <div className="space-y-6">
          
          <div className="p-4 rounded-xl border border-border bg-card/60 flex flex-col md:flex-row items-center justify-between gap-3">
            <div>
              <h3 className="text-sm font-bold text-foreground">
                حوكمة ومتابعة خطط معالجة المخاطر (Risk Treatment Plans)
              </h3>
              <p className="text-xs text-muted-foreground">
                متابعة تنفيذ الإجراءات التصحيحية، مسؤولي المعالجة، والتواريخ المستهدفة لضمان عودة المخاطر المتجاوزة إلى نطاق الشهية المعتمدة.
              </p>
            </div>

            <Button
              size="sm"
              onClick={handleOpenAddModal}
              className="text-xs font-bold bg-primary text-primary-foreground rounded-lg gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              إضافة خطة معالجة
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {risks.map((risk) => (
              <Card key={risk.id} className="border-border p-5 space-y-4 hover:border-primary/40 transition-colors">
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold text-primary px-1.5 py-0.5 rounded-sm bg-primary/10">
                      {risk.riskCode}
                    </span>
                    <Badge variant="outline" className="text-2xs border-border">
                      استراتيجية:{" "}
                      {risk.treatmentStrategy === "MITIGATE" && "تخفيف ومعالجة"}
                      {risk.treatmentStrategy === "TRANSFER" && "نقل وتأمين"}
                      {risk.treatmentStrategy === "ACCEPT" && "قبول ومراقبة"}
                      {risk.treatmentStrategy === "AVOID" && "تجنب النشاط"}
                    </Badge>
                  </div>
                  {renderAppetiteBadge(risk.appetiteStatus)}
                </div>

                <div>
                  <h4 className="text-xs font-bold text-foreground">{risk.riskName}</h4>
                  <p className="text-2xs text-muted-foreground mt-1">
                    {risk.department} ({risk.branchOrSubsidiary})
                  </p>
                </div>

                <div className="p-3 rounded-xl border border-border bg-muted/20 space-y-2">
                  <span className="text-2xs font-bold text-primary block">خطة العمل التنفيذية (Action Plan):</span>
                  <p className="text-xs text-foreground leading-relaxed">
                    {risk.treatmentActionPlan}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-2xs pt-2 border-t border-border">
                  <div>
                    <span className="text-muted-foreground block">المسؤول عن المعالجة:</span>
                    <span className="font-semibold text-foreground">{risk.treatmentOwner}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground block">تاريخ الاستحقاق:</span>
                    <span className="font-semibold text-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3 text-muted-foreground" />
                      {risk.dueDate}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between text-2xs pt-2 border-t border-border">
                  <span className="text-muted-foreground">
                    الحالة: <strong className="text-foreground">{risk.currentStatus}</strong>
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={() => handleOpenEditModal(risk)}
                      className="h-7 text-2xs"
                    >
                      تعديل الخطة
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => setSelectedRiskForDetails(risk)}
                      className="h-7 text-2xs"
                    >
                      التفاصيل الكاملة
                    </Button>
                  </div>
                </div>

              </Card>
            ))}
          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. DIALOG: VIEW COMPLETE 22 FIELDS FOR A RISK ITEM */}
      {/* ========================================================================= */}
      <Dialog open={!!selectedRiskForDetails} onOpenChange={(open) => !open && setSelectedRiskForDetails(null)}>
        <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto text-right p-6 rounded-2xl bg-card border-border">
          {selectedRiskForDetails && (
            <div className="space-y-6">
              
              <DialogHeader className="space-y-2 text-right border-b border-border pb-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded-md bg-primary/10">
                    {selectedRiskForDetails.riskCode}
                  </span>
                  {renderAppetiteBadge(selectedRiskForDetails.appetiteStatus)}
                </div>
                <DialogTitle className="text-lg font-black text-foreground">
                  {selectedRiskForDetails.riskName}
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground leading-relaxed">
                  {selectedRiskForDetails.riskDescription}
                </DialogDescription>
              </DialogHeader>

              {/* 22 Fields Structured Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                
                {/* Section 1: Classification & Entity Link */}
                <div className="p-4 rounded-xl border border-border bg-muted/20 space-y-3">
                  <h4 className="font-bold text-foreground border-b border-border pb-1">
                    ١. التبعية والربط المؤسسي:
                  </h4>
                  <div className="space-y-1.5 text-2xs">
                    <div><strong>مصدر الخطر:</strong> {selectedRiskForDetails.riskSource}</div>
                    <div><strong>تصنيف الخطر:</strong> {selectedRiskForDetails.categoryAr}</div>
                    <div><strong>الإدارة المعنية:</strong> {selectedRiskForDetails.department}</div>
                    <div><strong>العملية المرتبطة:</strong> {selectedRiskForDetails.businessProcess}</div>
                    <div><strong>الفرع أو الشركة التابعة:</strong> {selectedRiskForDetails.branchOrSubsidiary}</div>
                    <div><strong>مالك الخطر المؤسسي:</strong> {selectedRiskForDetails.riskOwner}</div>
                  </div>
                </div>

                {/* Section 2: Inherent & Residual Scoring */}
                <div className="p-4 rounded-xl border border-border bg-muted/20 space-y-3">
                  <h4 className="font-bold text-foreground border-b border-border pb-1">
                    ٢. التقييم الرقابي وشهية المخاطر:
                  </h4>
                  <div className="space-y-1.5 text-2xs">
                    <div><strong>تقييم الاحتمالية (1 - 5):</strong> {selectedRiskForDetails.likelihood} / 5</div>
                    <div><strong>تقييم الأثر (1 - 5):</strong> {selectedRiskForDetails.impact} / 5</div>
                    <div><strong>الخطر الكامن (Inherent):</strong> {selectedRiskForDetails.inherentRiskScore} / 25</div>
                    <div><strong>فاعلية الضوابط الحالية:</strong> {selectedRiskForDetails.controlEffectiveness}</div>
                    <div><strong>الخطر المتبقي (Residual):</strong> {selectedRiskForDetails.residualRiskScore} / 25</div>
                    <div><strong>اتجاه الخطر (Trend):</strong> {selectedRiskForDetails.trend}</div>
                  </div>
                </div>

                {/* Section 3: Root Causes & Potential Events */}
                <div className="p-4 rounded-xl border border-border bg-muted/20 space-y-3">
                  <h4 className="font-bold text-foreground border-b border-border pb-1">
                    ٣. الأسباب والأحداث المحتملة:
                  </h4>
                  <div>
                    <strong className="text-2xs block text-foreground mb-1">الأسباب المحتملة (Root Causes):</strong>
                    <ul className="list-disc list-inside space-y-1 text-2xs text-muted-foreground">
                      {selectedRiskForDetails.rootCauses.map((c, i) => (
                        <li key={i}>{c}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <strong className="text-2xs block text-foreground mb-1">الأحداث المحتملة (Potential Events):</strong>
                    <ul className="list-disc list-inside space-y-1 text-2xs text-muted-foreground">
                      {selectedRiskForDetails.potentialEvents.map((ev, i) => (
                        <li key={i}>{ev}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Section 4: 4D Impacts */}
                <div className="p-4 rounded-xl border border-border bg-muted/20 space-y-3">
                  <h4 className="font-bold text-foreground border-b border-border pb-1">
                    ٤. الآثار الرباعية المفصلة:
                  </h4>
                  <div className="space-y-1 text-2xs">
                    <div><strong>الأثر المالي:</strong> <span className="text-muted-foreground">{selectedRiskForDetails.impactFinancial}</span></div>
                    <div><strong>الأثر التشغيلي:</strong> <span className="text-muted-foreground">{selectedRiskForDetails.impactOperational}</span></div>
                    <div><strong>الأثر التنظيمي والامتثال:</strong> <span className="text-muted-foreground">{selectedRiskForDetails.impactRegulatory}</span></div>
                    <div><strong>أثر السمعة والصورة الذهنية:</strong> <span className="text-muted-foreground">{selectedRiskForDetails.impactReputational}</span></div>
                  </div>
                </div>

                {/* Section 5: Controls & Evidence */}
                <div className="p-4 rounded-xl border border-border bg-muted/20 space-y-3">
                  <h4 className="font-bold text-foreground border-b border-border pb-1">
                    ٥. الضوابط الحالية والأدلة الداعمة:
                  </h4>
                  <div>
                    <strong className="text-2xs block text-foreground mb-1">الضوابط الحالية:</strong>
                    <ul className="list-disc list-inside space-y-1 text-2xs text-muted-foreground">
                      {selectedRiskForDetails.existingControls.map((ctrl, i) => (
                        <li key={i}>{ctrl}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-border text-2xs">
                    <strong>الأدلة والمستندات الداعمة:</strong>
                    <p className="text-muted-foreground font-mono mt-0.5">{selectedRiskForDetails.supportingEvidence}</p>
                  </div>
                </div>

                {/* Section 6: KRI & Treatment */}
                <div className="p-4 rounded-xl border border-border bg-muted/20 space-y-3">
                  <h4 className="font-bold text-foreground border-b border-border pb-1">
                    ٦. مؤشر KRI وخطة المعالجة:
                  </h4>
                  <div className="space-y-1 text-2xs">
                    <div><strong>مؤشر الخطر (KRI):</strong> {selectedRiskForDetails.kriName}</div>
                    <div><strong>القيمة الحالية:</strong> {selectedRiskForDetails.kriCurrentValue} (الحد: {selectedRiskForDetails.kriThreshold})</div>
                    <div><strong>استراتيجية المعالجة:</strong> {selectedRiskForDetails.treatmentStrategy}</div>
                    <div><strong>خطة العمل:</strong> {selectedRiskForDetails.treatmentActionPlan}</div>
                    <div><strong>المسؤول عن المعالجة:</strong> {selectedRiskForDetails.treatmentOwner}</div>
                    <div><strong>تاريخ الاستحقاق:</strong> {selectedRiskForDetails.dueDate} | <strong>آخر تحديث:</strong> {selectedRiskForDetails.lastUpdatedDate}</div>
                  </div>
                </div>

              </div>

              <DialogFooter className="flex items-center justify-between border-t border-border pt-4">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    handleOpenEditModal(selectedRiskForDetails);
                    setSelectedRiskForDetails(null);
                  }}
                  className="text-xs"
                >
                  <Edit3 className="w-3.5 h-3.5 ml-1" />
                  تعديل هذا الخطر
                </Button>

                <Button
                  onClick={() => setSelectedRiskForDetails(null)}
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
      {/* 8. DIALOG: ADD / EDIT RISK MODAL (22 FIELDS ENTRY) */}
      {/* ========================================================================= */}
      <Dialog
        open={isAddingRisk || !!editingRisk}
        onOpenChange={(open) => {
          if (!open) {
            setIsAddingRisk(false);
            setEditingRisk(null);
          }
        }}
      >
        <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto text-right p-6 rounded-2xl bg-card border-border">
          <DialogHeader className="space-y-1 border-b border-border pb-3 text-right">
            <DialogTitle className="text-lg font-black text-foreground">
              {editingRisk ? "تعديل بيانات الخطر المؤسسي" : "تسجيل خطر مؤسسي جديد في السجل المركزي"}
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              يرجى استيفاء الحقول الـ 22 وفق معايير الحوكمة وإدارة المخاطر المؤسسية ERM.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-2 text-xs">
            
            {/* Row 1: Code, Name, Source, Category */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">رقم الخطر الفريد (Code):</label>
                <Input
                  value={formData.riskCode}
                  onChange={(e) => setFormData({ ...formData, riskCode: e.target.value })}
                  className="text-xs h-9 font-mono"
                />
              </div>

              <div className="md:col-span-2">
                <label className="text-2xs font-bold text-foreground block mb-1">اسم الخطر المؤسسي:</label>
                <Input
                  value={formData.riskName}
                  onChange={(e) => setFormData({ ...formData, riskName: e.target.value })}
                  placeholder="مثال: تعثر تدفقات السيولة في الفروع الغربية..."
                  className="text-xs h-9"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">تصنيف الخطر:</label>
                <select
                  value={formData.category}
                  onChange={(e) =>
                    setFormData({ ...formData, category: e.target.value as RiskCategory })
                  }
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="OPERATIONAL">تشغيلي وعمليات</option>
                  <option value="FINANCIAL">مالي وخزينة</option>
                  <option value="CYBER_IT">تقني وسيبراني</option>
                  <option value="COMPLIANCE">امتثال وتنظيمي</option>
                  <option value="STRATEGIC">استراتيجي وحوكمة</option>
                  <option value="FRAUD">احتيال ونزاهة</option>
                </select>
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">وصف الخطر وسياقه المؤسسي:</label>
              <Textarea
                rows={2}
                value={formData.riskDescription}
                onChange={(e) => setFormData({ ...formData, riskDescription: e.target.value })}
                placeholder="شرح تفصيلي لماهية الخطر وموقع حدوثه وظروفه..."
                className="text-xs"
              />
            </div>

            {/* Row 2: Department, Business Process, Branch/Subsidiary, Risk Owner */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الإدارة المعنية:</label>
                <Input
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  placeholder="الإدارة المالية..."
                  className="text-xs h-9"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">العملية المرتبطة:</label>
                <Input
                  value={formData.businessProcess}
                  onChange={(e) => setFormData({ ...formData, businessProcess: e.target.value })}
                  placeholder="إدارة التحصيل والائتمان..."
                  className="text-xs h-9"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الفرع أو الشركة التابعة:</label>
                <Input
                  value={formData.branchOrSubsidiary}
                  onChange={(e) => setFormData({ ...formData, branchOrSubsidiary: e.target.value })}
                  placeholder="الشركة التابعة أو الفروع الغربية..."
                  className="text-xs h-9"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">مالك الخطر المؤسسي:</label>
                <Input
                  value={formData.riskOwner}
                  onChange={(e) => setFormData({ ...formData, riskOwner: e.target.value })}
                  placeholder="الاسم والمنصب..."
                  className="text-xs h-9"
                />
              </div>
            </div>

            {/* Row 3: Scoring: Likelihood, Impact, Effectiveness, Trend */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 p-3 rounded-xl border border-border bg-muted/20">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">تقييم الاحتمالية (1 - 5):</label>
                <select
                  value={formData.likelihood}
                  onChange={(e) =>
                    setFormData({ ...formData, likelihood: parseInt(e.target.value, 10) })
                  }
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value={1}>1 - نادر جداً (Rare)</option>
                  <option value={2}>2 - غير مرجح (Unlikely)</option>
                  <option value={3}>3 - محتمل (Possible)</option>
                  <option value={4}>4 - مرجح (Likely)</option>
                  <option value={5}>5 - شبه مؤكد (Almost Certain)</option>
                </select>
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">تقييم الأثر (1 - 5):</label>
                <select
                  value={formData.impact}
                  onChange={(e) =>
                    setFormData({ ...formData, impact: parseInt(e.target.value, 10) })
                  }
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value={1}>1 - ضئيل جداً (Insignificant)</option>
                  <option value={2}>2 - طفيف (Minor)</option>
                  <option value={3}>3 - متوسط (Moderate)</option>
                  <option value={4}>4 - جسيم (Major)</option>
                  <option value={5}>5 - كارثي (Catastrophic)</option>
                </select>
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">فاعلية الضوابط الحالية:</label>
                <select
                  value={formData.controlEffectiveness}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      controlEffectiveness: e.target.value as ControlEffectivenessRating,
                    })
                  }
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="EFFECTIVE">فعالة (Effective)</option>
                  <option value="PARTIALLY_EFFECTIVE">فعالة جزئياً (Partially Effective)</option>
                  <option value="INEFFECTIVE">غير فعالة (Ineffective)</option>
                </select>
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">تحليل الاتجاه (Trend):</label>
                <select
                  value={formData.trend}
                  onChange={(e) =>
                    setFormData({ ...formData, trend: e.target.value as RiskTrendDirection })
                  }
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="STABLE">مستقر →</option>
                  <option value="RISING">صاعد ↗</option>
                  <option value="DECREASING">نازل ↘</option>
                </select>
              </div>
            </div>

            {/* Row 4: Causes, Events, Controls (Multi-line) */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الأسباب المحتملة (سطر لكل سبب):</label>
                <Textarea
                  rows={3}
                  value={formCausesText}
                  onChange={(e) => setFormCausesText(e.target.value)}
                  placeholder="سبب 1&#10;سبب 2..."
                  className="text-xs"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الأحداث المحتملة (سطر لكل حدث):</label>
                <Textarea
                  rows={3}
                  value={formEventsText}
                  onChange={(e) => setFormEventsText(e.target.value)}
                  placeholder="حدث 1&#10;حدث 2..."
                  className="text-xs"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الضوابط الحالية (سطر لكل ضابط):</label>
                <Textarea
                  rows={3}
                  value={formControlsText}
                  onChange={(e) => setFormControlsText(e.target.value)}
                  placeholder="ضابط 1&#10;ضابط 2..."
                  className="text-xs"
                />
              </div>
            </div>

            {/* Row 5: 4D Impacts */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الأثر المالي:</label>
                <Input
                  value={formData.impactFinancial}
                  onChange={(e) => setFormData({ ...formData, impactFinancial: e.target.value })}
                  placeholder="خسائر مالية تقدر بـ..."
                  className="text-xs h-9"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الأثر التشغيلي:</label>
                <Input
                  value={formData.impactOperational}
                  onChange={(e) => setFormData({ ...formData, impactOperational: e.target.value })}
                  placeholder="توقف العمليات..."
                  className="text-xs h-9"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الأثر التنظيمي:</label>
                <Input
                  value={formData.impactRegulatory}
                  onChange={(e) => setFormData({ ...formData, impactRegulatory: e.target.value })}
                  placeholder="غرامات أو مخالفات..."
                  className="text-xs h-9"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">أثر السمعة:</label>
                <Input
                  value={formData.impactReputational}
                  onChange={(e) => setFormData({ ...formData, impactReputational: e.target.value })}
                  placeholder="تراجع ثقة العملاء..."
                  className="text-xs h-9"
                />
              </div>
            </div>

            {/* Row 6: KRI Fields */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div className="md:col-span-2">
                <label className="text-2xs font-bold text-foreground block mb-1">اسم مؤشر الخطر (KRI):</label>
                <Input
                  value={formData.kriName}
                  onChange={(e) => setFormData({ ...formData, kriName: e.target.value })}
                  placeholder="مثال: نسبة الذمم المتأخرة > 90 يوماً..."
                  className="text-xs h-9"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">القيمة الحالية والحد:</label>
                <Input
                  value={formData.kriCurrentValue}
                  onChange={(e) => setFormData({ ...formData, kriCurrentValue: e.target.value })}
                  placeholder="مثال: 6.8% (الحد 8%)"
                  className="text-xs h-9"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">حالة مؤشر KRI:</label>
                <select
                  value={formData.kriStatus}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      kriStatus: e.target.value as "GREEN" | "AMBER" | "RED",
                    })
                  }
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="GREEN">أخضر (طبيعي)</option>
                  <option value="AMBER">أصفر (تحذير)</option>
                  <option value="RED">أحمر (إنذار حرج)</option>
                </select>
              </div>
            </div>

            {/* Row 7: Treatment Strategy & Plan */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">استراتيجية المعالجة:</label>
                <select
                  value={formData.treatmentStrategy}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      treatmentStrategy: e.target.value as RiskTreatmentStrategy,
                    })
                  }
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="MITIGATE">تخفيف ومعالجة (Mitigate)</option>
                  <option value="TRANSFER">نقل وتأمين (Transfer)</option>
                  <option value="ACCEPT">قبول ومراقبة (Accept)</option>
                  <option value="AVOID">تجنب النشاط (Avoid)</option>
                </select>
              </div>

              <div className="md:col-span-2">
                <label className="text-2xs font-bold text-foreground block mb-1">خطة المعالجة التنفيذية:</label>
                <Input
                  value={formData.treatmentActionPlan}
                  onChange={(e) => setFormData({ ...formData, treatmentActionPlan: e.target.value })}
                  placeholder="الإجراءات المتفق عليها للحد من الخطر..."
                  className="text-xs h-9"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">المسؤول عن المعالجة:</label>
                <Input
                  value={formData.treatmentOwner}
                  onChange={(e) => setFormData({ ...formData, treatmentOwner: e.target.value })}
                  placeholder="مسؤول التنفيذ..."
                  className="text-xs h-9"
                />
              </div>
            </div>

            {/* Row 8: Due Date, Status, Supporting Evidence */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">تاريخ الاستحقاق:</label>
                <Input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="text-xs h-9"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الحالة الحالية:</label>
                <select
                  value={formData.currentStatus}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      currentStatus: e.target.value as
                        | "OPEN"
                        | "IN_PROGRESS"
                        | "MITIGATED"
                        | "ESCALATED",
                    })
                  }
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="OPEN">مفتوح (Open)</option>
                  <option value="IN_PROGRESS">قيد المعالجة (In Progress)</option>
                  <option value="MITIGATED">تمت المعالجة (Mitigated)</option>
                  <option value="ESCALATED">مصعّد للجنة المراجعة (Escalated)</option>
                </select>
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الأدلة الداعمة / المستند:</label>
                <Input
                  value={formData.supportingEvidence}
                  onChange={(e) => setFormData({ ...formData, supportingEvidence: e.target.value })}
                  placeholder="اسم ملف أو تقرير فحص..."
                  className="text-xs h-9"
                />
              </div>
            </div>

          </div>

          <DialogFooter className="flex items-center justify-between border-t border-border pt-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setIsAddingRisk(false);
                setEditingRisk(null);
              }}
              className="text-xs"
            >
              إلغاء
            </Button>

            <Button
              onClick={handleSaveRisk}
              className="text-xs font-bold bg-primary text-primary-foreground"
            >
              حفظ الخطر في السجل
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
}
