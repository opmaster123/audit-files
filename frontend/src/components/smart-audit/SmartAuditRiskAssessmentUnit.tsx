import React, { useState, useMemo } from "react";
import {
  GitMerge,
  Target,
  ShieldAlert,
  Workflow,
  ShieldCheck,
  UserCheck,
  Briefcase,
  FileSearch,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  Sliders,
  TrendingUp,
  Search,
  Filter,
  Eye,
  RefreshCw,
  Database,
  Building2,
  Clock,
  Printer,
  ChevronDown,
  Layers,
  ArrowRight,
  HelpCircle,
  Flame,
  Award,
  Calendar,
  FileText,
  Activity,
  SlidersHorizontal,
  Info,
  Check,
  X,
  ExternalLink
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

import {
  TraceabilityChainLink,
  AuditableEntityRiskAssessment,
  AuditRiskFactorKey,
  AuditRiskFactorDefinition,
} from "./smart-audit-types";

import {
  DEFAULT_AUDIT_RISK_FACTORS,
  INITIAL_TRACEABILITY_CHAINS,
  INITIAL_AUDIT_ENTITY_ASSESSMENTS,
  calculateEntityAuditRiskScore,
} from "./smart-audit-traceability-mock-data";

export default function SmartAuditRiskAssessmentUnit() {
  const [activeMainTab, setActiveMainTab] = useState<string>("traceability");

  // Traceability State
  const [chains] = useState<TraceabilityChainLink[]>(INITIAL_TRACEABILITY_CHAINS);
  const [selectedChainId, setSelectedChainId] = useState<string>(chains[0]?.id || "chain-01");
  const [searchRiskQuery, setSearchRiskQuery] = useState<string>("");
  const [selectedTraceabilityNode, setSelectedTraceabilityNode] = useState<number>(1);

  // 15-Factor Risk Assessment Engine State
  const [factors, setFactors] = useState<AuditRiskFactorDefinition[]>(DEFAULT_AUDIT_RISK_FACTORS);
  const [factorWeights, setFactorWeights] = useState<Record<AuditRiskFactorKey, number>>(() => {
    const initWeights: Partial<Record<AuditRiskFactorKey, number>> = {};
    DEFAULT_AUDIT_RISK_FACTORS.forEach((f) => {
      initWeights[f.key] = f.defaultWeight;
    });
    return initWeights as Record<AuditRiskFactorKey, number>;
  });

  const [entities, setEntities] = useState<AuditableEntityRiskAssessment[]>(
    INITIAL_AUDIT_ENTITY_ASSESSMENTS
  );
  const [selectedEntityForModal, setSelectedEntityForModal] =
    useState<AuditableEntityRiskAssessment | null>(null);
  const [isWeightConfigOpen, setIsWeightConfigOpen] = useState<boolean>(false);
  const [weightValidationMessage, setWeightValidationMessage] = useState<string | null>(null);

  // Active Chain Link
  const activeChain = useMemo(() => {
    return chains.find((c) => c.id === selectedChainId) || chains[0];
  }, [chains, selectedChainId]);

  // Filtered Chains based on search
  const filteredChains = useMemo(() => {
    if (!searchRiskQuery.trim()) return chains;
    const q = searchRiskQuery.toLowerCase();
    return chains.filter(
      (c) =>
        c.risk.riskCode.toLowerCase().includes(q) ||
        c.risk.riskName.toLowerCase().includes(q) ||
        c.process.name.toLowerCase().includes(q) ||
        c.strategicObjective.title.toLowerCase().includes(q) ||
        c.leadAuditor.name.toLowerCase().includes(q)
    );
  }, [chains, searchRiskQuery]);

  // Total weight check
  const totalWeightSum = useMemo(() => {
    return Object.values(factorWeights).reduce((sum, w) => sum + w, 0);
  }, [factorWeights]);

  // Handle Weight Change
  const handleWeightChange = (key: AuditRiskFactorKey, val: number) => {
    setFactorWeights((prev) => ({
      ...prev,
      [key]: Math.max(0, Math.min(100, val)),
    }));
  };

  // Recalculate Audit Universe Entities Rankings
  const handleRecalculateUniverse = () => {
    if (totalWeightSum !== 100) {
      setWeightValidationMessage(`تنبيه: مجموع الأوزان الحالي هو ${totalWeightSum}%؛ يجب أن يكون 100% تماماً للمطابقة المنهجية.`);
    } else {
      setWeightValidationMessage(null);
    }

    const updated = entities.map((ent) => {
      const calc = calculateEntityAuditRiskScore(ent.scores, factorWeights);
      return {
        ...ent,
        totalWeightedScore: calc.totalWeightedScore,
        percentageScore: calc.percentageScore,
        priorityTier: calc.priorityTier,
        recommendedAuditFrequency: calc.recommendedAuditFrequency,
        allocatedHoursRecommended: calc.allocatedHoursRecommended,
      };
    });

    // Sort descending by total score
    updated.sort((a, b) => b.totalWeightedScore - a.totalWeightedScore);
    const reRanked = updated.map((item, idx) => ({ ...item, riskRank: idx + 1 }));

    setEntities(reRanked);
  };

  // Reset Weights to Default
  const handleResetWeights = () => {
    const defaultW: Partial<Record<AuditRiskFactorKey, number>> = {};
    DEFAULT_AUDIT_RISK_FACTORS.forEach((f) => {
      defaultW[f.key] = f.defaultWeight;
    });
    setFactorWeights(defaultW as Record<AuditRiskFactorKey, number>);
    setWeightValidationMessage(null);

    const updated = entities.map((ent) => {
      const calc = calculateEntityAuditRiskScore(
        ent.scores,
        defaultW as Record<AuditRiskFactorKey, number>
      );
      return {
        ...ent,
        totalWeightedScore: calc.totalWeightedScore,
        percentageScore: calc.percentageScore,
        priorityTier: calc.priorityTier,
        recommendedAuditFrequency: calc.recommendedAuditFrequency,
        allocatedHoursRecommended: calc.allocatedHoursRecommended,
      };
    });
    updated.sort((a, b) => b.totalWeightedScore - a.totalWeightedScore);
    setEntities(updated.map((item, idx) => ({ ...item, riskRank: idx + 1 })));
  };

  // Helper Badge Renderers
  const renderPriorityTierBadge = (tier: AuditableEntityRiskAssessment["priorityTier"]) => {
    switch (tier) {
      case "TIER_1_TOP_PRIORITY":
        return (
          <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive text-2xs font-bold flex items-center gap-1">
            <Flame className="w-3 h-3 text-destructive" />
            أولوية قصوى (سنوي إلزامي)
          </Badge>
        );
      case "TIER_2_HIGH":
        return (
          <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning text-2xs font-bold flex items-center gap-1">
            <AlertTriangle className="w-3 h-3 text-warning" />
            أولوية مرتفعة (سنوي)
          </Badge>
        );
      case "TIER_3_MEDIUM":
        return (
          <Badge variant="outline" className="border-info/30 bg-info/10 text-info text-2xs font-bold flex items-center gap-1">
            <Activity className="w-3 h-3 text-info" />
            أولوية متوسطة (كل عامين)
          </Badge>
        );
      case "TIER_4_LOW":
      default:
        return (
          <Badge variant="outline" className="border-success/30 bg-success/10 text-success text-2xs font-bold flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3 text-success" />
            أولوية منخفضة (كل 3 أعوام)
          </Badge>
        );
    }
  };

  // Node Names in Arabic for the 10-Node Chain
  const CHAIN_NODES = [
    { num: 1, title: "الهدف الاستراتيجي", icon: Target, subtitle: "الغايات العليا" },
    { num: 2, title: "الخطر المؤسسي", icon: ShieldAlert, subtitle: "التهديدات والشهية" },
    { num: 3, title: "العملية التشغيلية", icon: Workflow, subtitle: "مسار النشاط" },
    { num: 4, title: "الضابط الرقابي", icon: ShieldCheck, subtitle: "الخط الأول (المسؤولية التنفيذية)" },
    { num: 5, title: "مالك الخطر", icon: UserCheck, subtitle: "المسؤولية التنفيذية" },
    { num: 6, title: "المراجع المسؤول", icon: Briefcase, subtitle: "فريق المراجعة" },
    { num: 7, title: "مهمة المراجعة", icon: FileSearch, subtitle: "النطاق والميدان" },
    { num: 8, title: "الملاحظة (5C)", icon: AlertTriangle, subtitle: "الفجوة الموثقة" },
    { num: 9, title: "التوصية المهنية", icon: Lightbulb, subtitle: "الإجراء المصحح" },
    { num: 10, title: "خطة المعالجة", icon: CheckCircle2, subtitle: "الأثر المستدام" },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HERO HEADER */}
      {/* ========================================================================= */}
      <Card className="border-border bg-gradient-to-r from-card via-card to-primary/5 shadow-xs overflow-hidden">
        <CardHeader className="p-6 md:p-8 border-b border-border space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="outline" className="px-3.5 py-1 text-xs font-bold rounded-full border-primary/30 bg-primary/5 text-primary flex items-center gap-2">
              <GitMerge className="w-3.5 h-3.5 text-primary" />
              منظومة ترابط الرقابة ومحرك تقييم مخاطر خطة المراجعة
            </Badge>
            <span className="text-xs font-mono text-muted-foreground">End-to-End Governance Traceability & Universe Prioritization</span>
          </div>

          <CardTitle className="text-2xl md:text-3xl font-black text-foreground leading-tight">
            سلسلة الترابط الذهبية (Golden Lineage Chain) ومحرك تقييم مخاطر مجتمع المراجعة
          </CardTitle>

          <CardDescription className="text-xs md:text-sm text-muted-foreground leading-relaxed max-w-4xl">
            نموذج بيانات مترابط يربط المسار الكامل: <strong className="text-foreground">الهدف الاستراتيجي ← الخطر ← العملية ← الضابط الرقابي ← مالك الخطر ← المراجع المسؤول ← مهمة المراجعة ← الملاحظة ← التوصية ← خطة المعالجة</strong>، متكاملاً مع محرك تقييم مخاطر المراجعة الداخلية المعتمد على <strong>15 معياراً مؤسسياً</strong> وأوزان ومصادر معلومات ومبررات تفصيلية لترتيب أولويات الخطة السنوية.
          </CardDescription>

          {/* Quick Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-border">
            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">سلاسل الترابط الذهبية الموثقة</span>
              <div className="text-xl font-black text-foreground">{chains.length} سلاسل كاملة</div>
              <span className="text-2xs text-muted-foreground">10 نقاط ارتباط كاملة لكل سلسلة</span>
            </div>

            <div className="p-3.5 rounded-xl border border-destructive/20 bg-destructive/5 space-y-1">
              <span className="text-2xs text-destructive font-semibold block">وحدات الأولوية القصوى (Tier 1)</span>
              <div className="text-xl font-black text-destructive">
                {entities.filter((e) => e.priorityTier === "TIER_1_TOP_PRIORITY").length} وحدات
              </div>
              <span className="text-2xs text-destructive font-medium">مراجعة سنوية إلزامية</span>
            </div>

            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">معايير التقييم المؤسسي</span>
              <div className="text-xl font-black text-foreground">{factors.length} معياراً مهنياً</div>
              <span className="text-2xs text-muted-foreground">أوزان مخصصة ومصادر موثقة</span>
            </div>

            <div className="p-3.5 rounded-xl border border-border bg-card/60 space-y-1">
              <span className="text-2xs text-muted-foreground font-semibold block">ساعات المراجعة السنوية الموصى بها</span>
              <div className="text-xl font-black text-foreground">
                {entities.reduce((sum, e) => sum + e.allocatedHoursRecommended, 0)} ساعة
              </div>
              <span className="text-2xs text-muted-foreground">موزعة حسب الأهمية والمخاطر</span>
            </div>
          </div>
        </CardHeader>

        {/* Master Sub-Tabs Switcher */}
        <div className="px-6 py-3 bg-muted/20 border-b border-border">
          <Tabs value={activeMainTab} onValueChange={setActiveMainTab} className="w-full">
            <TabsList className="bg-muted/50 p-1 rounded-xl h-auto flex flex-wrap gap-1">
              
              <TabsTrigger
                value="traceability"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-4 py-2 transition-all flex items-center gap-1.5"
              >
                <GitMerge className="w-3.5 h-3.5" />
                المستكشف المترابط لسلسلة القيمة والرقابة (10 عقد)
              </TabsTrigger>

              <TabsTrigger
                value="risk-engine"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-4 py-2 transition-all flex items-center gap-1.5"
              >
                <Sliders className="w-3.5 h-3.5" />
                محرك تقييم مخاطر مجتمع المراجعة وترتيب الخطة (15 معياراً)
              </TabsTrigger>

            </TabsList>
          </Tabs>
        </div>
      </Card>

      {/* ========================================================================= */}
      {/* 2. SUB-TAB 1: TRACEABILITY CHAIN EXPLORER (10 NODES) */}
      {/* ========================================================================= */}
      {activeMainTab === "traceability" && (
        <div className="space-y-6">
          
          {/* Chain Selector Bar */}
          <div className="p-4 rounded-xl border border-border bg-card/60 space-y-3">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              
              <div className="flex-1 space-y-1">
                <span className="text-2xs font-bold text-primary block">اختر السلسلة المترابطة لاستكشاف مسارها الكامل:</span>
                <div className="flex flex-wrap gap-2">
                  {filteredChains.map((c) => (
                    <Button
                      key={c.id}
                      size="sm"
                      variant={selectedChainId === c.id ? "default" : "outline"}
                      onClick={() => {
                        setSelectedChainId(c.id);
                        setSelectedTraceabilityNode(1);
                      }}
                      className="text-xs h-9 rounded-xl font-semibold gap-1.5"
                    >
                      <span className="font-mono text-2xs">{c.risk.riskCode}</span>
                      <span className="line-clamp-1">{c.risk.riskName}</span>
                    </Button>
                  ))}
                </div>
              </div>

              {/* Search Risk / Process / Auditor */}
              <div className="relative w-full md:w-72">
                <Search className="w-4 h-4 absolute right-3 top-3 text-muted-foreground" />
                <Input
                  value={searchRiskQuery}
                  onChange={(e) => setSearchRiskQuery(e.target.value)}
                  placeholder="بحث بكود الخطر، العملية، المراجع..."
                  className="pr-9 h-10 text-xs rounded-xl"
                />
              </div>

            </div>
          </div>

          {/* Visual 10-Node Flow Pipeline */}
          <Card className="border-border p-6 shadow-xs overflow-hidden">
            <div className="space-y-4">
              
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                    <Workflow className="w-4 h-4 text-primary" />
                    مسار التدفق الرقابي المترابط (End-to-End Governance Lineage Pipeline)
                  </h3>
                  <p className="text-xs text-muted-foreground">
                    انقر على أي عقدة من العقد الـ 10 لاستعراض بياناتها التفصيلية وأدلتها ومسؤوليها فوراً:
                  </p>
                </div>
                <Badge variant="outline" className="border-primary/30 text-primary text-2xs font-mono font-bold">
                  {activeChain.chainId}
                </Badge>
              </div>

              {/* Horizontal Scrollable 10-Step Interactive Stepper */}
              <div className="overflow-x-auto pb-4 no-scrollbar">
                <div className="flex items-center justify-between min-w-[950px] gap-2 p-2">
                  {CHAIN_NODES.map((node, idx) => {
                    const IconComponent = node.icon;
                    const isSelected = selectedTraceabilityNode === node.num;

                    return (
                      <React.Fragment key={node.num}>
                        <button
                          type="button"
                          onClick={() => setSelectedTraceabilityNode(node.num)}
                          className={`flex flex-col items-center p-3 rounded-xl border text-center transition-all cursor-pointer min-w-[85px] max-w-[100px] ${
                            isSelected
                              ? "border-primary bg-primary/10 shadow-sm ring-2 ring-primary/40 scale-105"
                              : "border-border bg-card/60 hover:bg-muted/30"
                          }`}
                        >
                          <div
                            className={`w-8 h-8 rounded-full flex items-center justify-center mb-1.5 ${
                              isSelected
                                ? "bg-primary text-primary-foreground font-black"
                                : "bg-muted text-muted-foreground font-bold"
                            }`}
                          >
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <span className="text-3xs font-bold text-muted-foreground">
                            {node.num}. {node.title}
                          </span>
                          <span className="text-3xs text-muted-foreground line-clamp-1 mt-0.5">
                            {node.subtitle}
                          </span>
                        </button>

                        {idx < CHAIN_NODES.length - 1 && (
                          <div className="flex-1 flex items-center justify-center">
                            <div className="h-0.5 w-full bg-border relative">
                              <div
                                className={`h-0.5 transition-all ${
                                  selectedTraceabilityNode > node.num ? "bg-primary w-full" : "w-0"
                                }`}
                              />
                            </div>
                          </div>
                        )}
                      </React.Fragment>
                    );
                  })}
                </div>
              </div>

            </div>
          </Card>

          {/* Selected Node Deep-Dive Card */}
          <Card className="border-border p-6 shadow-xs bg-gradient-to-br from-card via-card to-muted/20">
            <div className="space-y-4">
              
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                <div className="flex items-center gap-2">
                  <Badge className="bg-primary text-primary-foreground text-xs font-bold">
                    العقدة {selectedTraceabilityNode} من 10
                  </Badge>
                  <h4 className="text-base font-black text-foreground">
                    {CHAIN_NODES.find((n) => n.num === selectedTraceabilityNode)?.title}
                  </h4>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={selectedTraceabilityNode === 1}
                    onClick={() => setSelectedTraceabilityNode((prev) => Math.max(1, prev - 1))}
                    className="text-xs h-8"
                  >
                    السابق
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    disabled={selectedTraceabilityNode === 10}
                    onClick={() => setSelectedTraceabilityNode((prev) => Math.min(10, prev + 1))}
                    className="text-xs h-8"
                  >
                    التالي
                  </Button>
                </div>
              </div>

              {/* Dynamic Content based on selectedTraceabilityNode */}
              {selectedTraceabilityNode === 1 && (
                <div className="space-y-3 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded-sm bg-primary/10">
                      {activeChain.strategicObjective.code}
                    </span>
                    <Badge variant="outline" className="border-border text-xs">
                      ركيزة: {activeChain.strategicObjective.pillar}
                    </Badge>
                  </div>
                  <h5 className="text-base font-bold text-foreground">
                    {activeChain.strategicObjective.title}
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {activeChain.strategicObjective.description}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">مؤشر الأداء المستهدف (Target KPI):</span>
                      <strong className="text-foreground">{activeChain.strategicObjective.targetKpi}</strong>
                    </div>
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">القطاع / الإدارة الحاضنة:</span>
                      <strong className="text-foreground">{activeChain.strategicObjective.department}</strong>
                    </div>
                  </div>
                </div>
              )}

              {selectedTraceabilityNode === 2 && (
                <div className="space-y-3 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded-sm bg-primary/10">
                      {activeChain.risk.riskCode}
                    </span>
                    <Badge variant="outline" className="border-border text-xs">
                      {activeChain.risk.categoryAr}
                    </Badge>
                  </div>
                  <h5 className="text-base font-bold text-foreground">
                    {activeChain.risk.riskName}
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {activeChain.risk.riskDescription}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">الخطر الكامن:</span>
                      <strong className="text-foreground text-sm">{activeChain.risk.inherentRiskScore} / 25</strong>
                    </div>
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">فاعلية الضوابط:</span>
                      <strong className="text-foreground">{activeChain.risk.controlEffectiveness}</strong>
                    </div>
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">الخطر المتبقي:</span>
                      <strong className="text-foreground text-sm">{activeChain.risk.residualRiskScore} / 25</strong>
                    </div>
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">شهية المخاطر:</span>
                      <strong className="text-foreground">{activeChain.risk.appetiteStatus}</strong>
                    </div>
                  </div>
                </div>
              )}

              {selectedTraceabilityNode === 3 && (
                <div className="space-y-3 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded-sm bg-primary/10">
                      {activeChain.process.code}
                    </span>
                    <Badge variant="outline" className="border-border text-xs">
                      حالة التوثيق: {activeChain.process.documentationStatus}
                    </Badge>
                  </div>
                  <h5 className="text-base font-bold text-foreground">
                    {activeChain.process.name}
                  </h5>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">مالك العملية (Process Owner):</span>
                      <strong className="text-foreground">{activeChain.process.processOwner}</strong>
                    </div>
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">الإدارة المسؤولة:</span>
                      <strong className="text-foreground">{activeChain.process.department}</strong>
                    </div>
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">مستوى الأهمية التشغيلية:</span>
                      <strong className="text-foreground">{activeChain.process.criticality}</strong>
                    </div>
                  </div>
                </div>
              )}

              {selectedTraceabilityNode === 4 && (
                <div className="space-y-3 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded-sm bg-primary/10">
                      {activeChain.control.code}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        activeChain.control.testResult === "Effective"
                          ? "border-success/30 text-success bg-success/5"
                          : "border-destructive/30 text-destructive bg-destructive/5"
                      }`}
                    >
                      نتيجة الاختبار: {activeChain.control.testResult}
                    </Badge>
                  </div>
                  <h5 className="text-base font-bold text-foreground">
                    {activeChain.control.name}
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {activeChain.control.description}
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs">
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">نوع الضابط:</span>
                      <strong className="text-foreground">{activeChain.control.type}</strong>
                    </div>
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">طبيعة الضابط:</span>
                      <strong className="text-foreground">{activeChain.control.nature}</strong>
                    </div>
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">تكرار التنفيذ:</span>
                      <strong className="text-foreground">{activeChain.control.frequency}</strong>
                    </div>
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">تاريخ آخر اختبار:</span>
                      <strong className="text-foreground">{activeChain.control.lastTestedDate}</strong>
                    </div>
                  </div>
                </div>
              )}

              {selectedTraceabilityNode === 5 && (
                <div className="space-y-3 animate-in fade-in">
                  <h5 className="text-base font-bold text-foreground">
                    {activeChain.riskOwner.name}
                  </h5>
                  <p className="text-xs text-muted-foreground">
                    {activeChain.riskOwner.role}
                  </p>
                  <div className="p-3 rounded-lg border border-border bg-card text-xs space-y-1">
                    <span className="text-2xs text-muted-foreground block">القطاع / الإدارة:</span>
                    <strong className="text-foreground">{activeChain.riskOwner.department}</strong>
                    <p className="text-2xs text-muted-foreground pt-1">
                      مسؤول عن تصميم وتشغيل الضوابط الرقابية كخط دفاع أول ومتابعة مؤشرات الخطر الرئيسية KRI وتقديم التعهدات الإدارية.
                    </p>
                  </div>
                </div>
              )}

              {selectedTraceabilityNode === 6 && (
                <div className="space-y-3 animate-in fade-in">
                  <h5 className="text-base font-bold text-foreground">
                    {activeChain.leadAuditor.name}
                  </h5>
                  <p className="text-xs text-muted-foreground">
                    {activeChain.leadAuditor.title}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {activeChain.leadAuditor.certifications.map((cert) => (
                      <Badge key={cert} variant="outline" className="text-2xs border-primary/30 text-primary">
                        {cert}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {selectedTraceabilityNode === 7 && (
                <div className="space-y-3 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded-sm bg-primary/10">
                      {activeChain.auditEngagement.code}
                    </span>
                    <Badge variant="outline" className="border-border text-xs">
                      {activeChain.auditEngagement.period}
                    </Badge>
                  </div>
                  <h5 className="text-base font-bold text-foreground">
                    {activeChain.auditEngagement.title}
                  </h5>
                  <div className="p-3 rounded-lg border border-border bg-card text-xs">
                    <span className="text-2xs text-muted-foreground block">التصنيف الإجمالي للمهمة (Overall Rating):</span>
                    <strong className="text-foreground">{activeChain.auditEngagement.overallRating}</strong>
                  </div>
                </div>
              )}

              {selectedTraceabilityNode === 8 && (
                <div className="space-y-3 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-destructive px-2 py-0.5 rounded-sm bg-destructive/10">
                      {activeChain.finding.refNo}
                    </span>
                    <Badge variant="outline" className="border-destructive/30 text-destructive text-xs">
                      الأثر المالي: {activeChain.finding.financialExposureSR.toLocaleString()} ريال
                    </Badge>
                  </div>
                  <h5 className="text-base font-bold text-foreground">
                    {activeChain.finding.title}
                  </h5>
                  
                  {/* The 5 C's Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 text-xs">
                    <div className="p-3 rounded-lg border border-border bg-card space-y-1">
                      <strong className="text-2xs text-primary block">١. المعيار (Criteria):</strong>
                      <p className="text-2xs text-muted-foreground">{activeChain.finding.criteria}</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border bg-card space-y-1">
                      <strong className="text-2xs text-primary block">٢. الواقع الفعلي (Condition):</strong>
                      <p className="text-2xs text-muted-foreground">{activeChain.finding.condition}</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border bg-card space-y-1">
                      <strong className="text-2xs text-primary block">٣. السبب الجذري (Cause):</strong>
                      <p className="text-2xs text-muted-foreground">{activeChain.finding.cause}</p>
                    </div>
                    <div className="p-3 rounded-lg border border-border bg-card space-y-1">
                      <strong className="text-2xs text-primary block">٤. الأثر والتبعات (Consequence):</strong>
                      <p className="text-2xs text-muted-foreground">{activeChain.finding.consequence}</p>
                    </div>
                  </div>
                </div>
              )}

              {selectedTraceabilityNode === 9 && (
                <div className="space-y-3 animate-in fade-in">
                  <Badge variant="outline" className="border-warning/30 text-warning text-2xs">
                    أولوية: {activeChain.recommendation.priority}
                  </Badge>
                  <h5 className="text-base font-bold text-foreground">
                    {activeChain.recommendation.title}
                  </h5>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {activeChain.recommendation.actionSummary}
                  </p>
                </div>
              )}

              {selectedTraceabilityNode === 10 && (
                <div className="space-y-3 animate-in fade-in">
                  <div className="flex items-center justify-between">
                    <Badge variant="outline" className="border-primary/30 text-primary text-xs">
                      الحالة: {activeChain.remediationPlan.status}
                    </Badge>
                    <span className="text-xs font-mono font-bold text-foreground">
                      نسبة الإنجاز: {activeChain.remediationPlan.progressPercentage}%
                    </span>
                  </div>
                  <h5 className="text-base font-bold text-foreground">
                    {activeChain.remediationPlan.planTitle}
                  </h5>
                  <Progress value={activeChain.remediationPlan.progressPercentage} className="h-2" />
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs">
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">المسؤول عن التنفيذ:</span>
                      <strong className="text-foreground">{activeChain.remediationPlan.owner}</strong>
                    </div>
                    <div className="p-3 rounded-lg border border-border bg-card">
                      <span className="text-2xs text-muted-foreground block">تاريخ الاستحقاق الملزم:</span>
                      <strong className="text-foreground">{activeChain.remediationPlan.dueDate}</strong>
                    </div>
                  </div>
                  <div className="p-3 rounded-lg border border-border bg-muted/20 text-xs">
                    <span className="text-2xs text-muted-foreground block">رد وتعهد الإدارة التنفيذية:</span>
                    <p className="text-foreground mt-0.5">{activeChain.remediationPlan.managementResponse}</p>
                  </div>
                </div>
              )}

            </div>
          </Card>

          {/* Traceability Matrix Full View */}
          <Card className="border-border shadow-xs overflow-hidden">
            <CardHeader className="p-4 border-b border-border">
              <CardTitle className="text-sm font-bold text-foreground flex items-center justify-between">
                <span>مصفوفة الترابط الشاملة لكافة المخاطر والعمليات والمهام (Traceability Matrix)</span>
                <span className="text-2xs text-muted-foreground font-normal">Cross-functional GRC mapping</span>
              </CardTitle>
            </CardHeader>
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-muted/40 border-b border-border text-muted-foreground font-bold text-right">
                    <th className="p-3">الهدف الاستراتيجي</th>
                    <th className="p-3">الخطر المؤسسي</th>
                    <th className="p-3">العملية المرتبطة</th>
                    <th className="p-3">الضابط الرقابي</th>
                    <th className="p-3">مهمة المراجعة</th>
                    <th className="p-3">الملاحظة والتوصية</th>
                    <th className="p-3">خطة المعالجة</th>
                    <th className="p-3 text-center">إجراء</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {chains.map((chain) => (
                    <tr key={chain.id} className="hover:bg-muted/20 transition-colors">
                      <td className="p-3 align-top max-w-[160px]">
                        <span className="font-bold text-foreground line-clamp-2">{chain.strategicObjective.title}</span>
                        <span className="text-3xs text-muted-foreground font-mono">{chain.strategicObjective.code}</span>
                      </td>
                      <td className="p-3 align-top max-w-[160px]">
                        <span className="font-mono text-2xs font-bold text-primary block">{chain.risk.riskCode}</span>
                        <span className="font-semibold text-foreground line-clamp-2">{chain.risk.riskName}</span>
                      </td>
                      <td className="p-3 align-top max-w-[140px]">
                        <span className="text-foreground line-clamp-2">{chain.process.name}</span>
                        <span className="text-3xs text-muted-foreground">{chain.process.processOwner}</span>
                      </td>
                      <td className="p-3 align-top max-w-[140px]">
                        <span className="text-foreground line-clamp-2">{chain.control.name}</span>
                        <Badge variant="outline" className="text-3xs mt-1 border-border">{chain.control.type}</Badge>
                      </td>
                      <td className="p-3 align-top max-w-[140px]">
                        <span className="font-mono text-2xs text-primary block">{chain.auditEngagement.code}</span>
                        <span className="text-muted-foreground line-clamp-1">{chain.auditEngagement.title}</span>
                      </td>
                      <td className="p-3 align-top max-w-[160px]">
                        <span className="font-bold text-destructive line-clamp-1">{chain.finding.title}</span>
                        <span className="text-3xs text-muted-foreground line-clamp-2 mt-0.5">{chain.recommendation.title}</span>
                      </td>
                      <td className="p-3 align-top max-w-[140px]">
                        <span className="text-foreground line-clamp-1 font-semibold">{chain.remediationPlan.planTitle}</span>
                        <div className="flex items-center gap-1.5 mt-1 text-3xs text-muted-foreground">
                          <span>{chain.remediationPlan.dueDate}</span>
                          <span>•</span>
                          <span className="text-primary font-bold">{chain.remediationPlan.progressPercentage}%</span>
                        </div>
                      </td>
                      <td className="p-3 align-top text-center">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setSelectedChainId(chain.id);
                            setSelectedTraceabilityNode(1);
                            window.scrollTo({ top: 300, behavior: "smooth" });
                          }}
                          className="h-8 text-2xs text-primary font-bold"
                        >
                          تتبع المسار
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
      {/* 3. SUB-TAB 2: 15-FACTOR AUDIT RISK ASSESSMENT ENGINE */}
      {/* ========================================================================= */}
      {activeMainTab === "risk-engine" && (
        <div className="space-y-6">
          
          {/* Engine Header & Weights Customizer Toggle */}
          <div className="p-4 rounded-xl border border-border bg-card/60 flex flex-col md:flex-row items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Sliders className="w-4 h-4 text-primary" />
                محرك تقييم وترتيب أولويات مجتمع المراجعة الداخلية (15 معياراً مهنياً)
              </h3>
              <p className="text-xs text-muted-foreground">
                يقوم المحرك باحتساب درجة الخطر الموزونة لكل وحدة قابلة للمراجعة (Auditable Entity) لتحديد ترتيبها الدقيق في الخطة السنوية وفق المنهجية المعتمدة.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={isWeightConfigOpen ? "default" : "outline"}
                onClick={() => setIsWeightConfigOpen(!isWeightConfigOpen)}
                className="text-xs font-bold gap-1.5"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                {isWeightConfigOpen ? "إخفاء أوزان المعايير" : "تعديل أوزان المعايير الـ 15"}
              </Button>

              <Button
                size="sm"
                onClick={handleRecalculateUniverse}
                className="text-xs font-bold bg-primary text-primary-foreground gap-1.5"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                إعادة الاحتساب والترتيب فوراً
              </Button>
            </div>
          </div>

          {/* Validation Alert */}
          {weightValidationMessage && (
            <div className="p-3 rounded-xl border border-destructive/30 bg-destructive/10 text-destructive text-xs font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 flex-shrink-0" />
              {weightValidationMessage}
            </div>
          )}

          {/* Collapsible Factor Weights Configurator */}
          {isWeightConfigOpen && (
            <Card className="border-border p-6 shadow-xs animate-in slide-in-from-top-2 duration-200">
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-border pb-3">
                  <div>
                    <h4 className="text-sm font-black text-foreground">
                      ضبط الأوزان النسبية للمعايير الـ 15 (يجب أن يكون المجموع 100%)
                    </h4>
                    <p className="text-xs text-muted-foreground">
                      عدّل نسب التأثير لكل معيار بما يتوافق مع استراتيجية مجلس الإدارة وطبيعة القطاع:
                    </p>
                  </div>
                  <div className="flex items-center gap-3">
                    <span
                      className={`text-xs font-mono font-bold px-2.5 py-1 rounded-md ${
                        totalWeightSum === 100
                          ? "bg-success/10 text-success border border-success/30"
                          : "bg-destructive/10 text-destructive border border-destructive/30"
                      }`}
                    >
                      المجموع: {totalWeightSum}%
                    </span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={handleResetWeights}
                      className="text-xs h-8"
                    >
                      استعادة الافتراضي
                    </Button>
                  </div>
                </div>

                {/* 15 Factors Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {factors.map((factor) => {
                    const currentW = factorWeights[factor.key] || 0;
                    return (
                      <div
                        key={factor.key}
                        className="p-3 rounded-xl border border-border bg-card/60 space-y-1.5 text-xs hover:border-primary/40 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-foreground">
                            {factor.number}. {factor.nameAr}
                          </span>
                          <span className="font-mono font-bold text-primary">{currentW}%</span>
                        </div>
                        <p className="text-3xs text-muted-foreground line-clamp-1">
                          {factor.description}
                        </p>
                        <div className="flex items-center gap-2 pt-1">
                          <Input
                            type="number"
                            min={0}
                            max={50}
                            value={currentW}
                            onChange={(e) =>
                              handleWeightChange(factor.key, parseInt(e.target.value, 10) || 0)
                            }
                            className="h-8 text-xs font-mono w-20"
                          />
                          <span className="text-3xs text-muted-foreground line-clamp-1">
                            المصدر: {factor.dataSource}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </Card>
          )}

          {/* Ranked Audit Universe Priority Table */}
          <Card className="border-border shadow-xs overflow-hidden">
            <CardHeader className="p-4 border-b border-border bg-muted/20">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <CardTitle className="text-sm font-black text-foreground">
                    جدول ترتيب مجتمع المراجعة بحسب الأهمية والمخاطر (Audit Universe Risk-Ranked Priority)
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground mt-0.5">
                    الترتيب المعتمد لتوزيع الموارد وساعات المراجعة وتحديد فترات التغطية في الخطة السنوية
                  </CardDescription>
                </div>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => window.print()}
                  className="text-xs h-8 gap-1.5"
                >
                  <Printer className="w-3.5 h-3.5" />
                  طباعة التقرير الترتيبي
                </Button>
              </div>
            </CardHeader>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-muted/40 border-b border-border text-muted-foreground font-bold text-right">
                    <th className="p-3 text-center">الترتيب</th>
                    <th className="p-3">الوحدة القابلة للمراجعة</th>
                    <th className="p-3">القطاع / الإدارة</th>
                    <th className="p-3 text-center">درجة الخطر الموزونة</th>
                    <th className="p-3 text-center">فئة الأولوية</th>
                    <th className="p-3 text-center">دورة المراجعة المقترحة</th>
                    <th className="p-3 text-center">الساعات المقدرة</th>
                    <th className="p-3">أبرز محركات الترتيب (Top Drivers)</th>
                    <th className="p-3 text-center">الفحص والتبرير</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {entities.map((entity) => (
                    <tr key={entity.entityId} className="hover:bg-muted/20 transition-colors">
                      
                      {/* Rank */}
                      <td className="p-3 align-top text-center">
                        <div
                          className={`w-7 h-7 mx-auto rounded-full flex items-center justify-center font-black text-xs ${
                            entity.riskRank === 1
                              ? "bg-destructive text-destructive-foreground"
                              : entity.riskRank === 2
                              ? "bg-warning text-warning-foreground"
                              : entity.riskRank === 3
                              ? "bg-info text-info-foreground"
                              : "bg-muted text-foreground"
                          }`}
                        >
                          {entity.riskRank}
                        </div>
                      </td>

                      {/* Name & Code */}
                      <td className="p-3 align-top max-w-[200px]">
                        <span className="font-mono text-2xs font-bold text-primary block">
                          {entity.entityCode}
                        </span>
                        <strong className="text-foreground line-clamp-2">
                          {entity.entityName}
                        </strong>
                      </td>

                      {/* Unit */}
                      <td className="p-3 align-top text-2xs text-muted-foreground">
                        {entity.businessUnit}
                      </td>

                      {/* Score */}
                      <td className="p-3 align-top text-center">
                        <div className="inline-block p-1.5 rounded-lg border border-border bg-card text-center space-y-0.5">
                          <div className="text-sm font-black text-foreground">
                            {entity.totalWeightedScore.toFixed(2)} / 5.0
                          </div>
                          <Progress value={entity.percentageScore} className="h-1.5 w-16 mx-auto" />
                        </div>
                      </td>

                      {/* Priority Tier */}
                      <td className="p-3 align-top text-center">
                        {renderPriorityTierBadge(entity.priorityTier)}
                      </td>

                      {/* Frequency */}
                      <td className="p-3 align-top text-center">
                        <Badge variant="outline" className="text-3xs border-border">
                          {entity.recommendedAuditFrequency === "ANNUAL_MANDATORY" && "سنوي إلزامي"}
                          {entity.recommendedAuditFrequency === "BIENNIAL" && "كل سنتين"}
                          {entity.recommendedAuditFrequency === "TRIENNIAL" && "كل 3 سنوات"}
                          {entity.recommendedAuditFrequency === "CONTINUOUS_MONITORING" && "مراقبة مستمرة"}
                        </Badge>
                      </td>

                      {/* Hours */}
                      <td className="p-3 align-top text-center font-mono font-bold text-foreground">
                        {entity.allocatedHoursRecommended} س
                      </td>

                      {/* Drivers */}
                      <td className="p-3 align-top max-w-[220px]">
                        <div className="space-y-1 text-2xs">
                          {entity.topRiskDrivers.slice(0, 2).map((d, i) => (
                            <div key={i} className="line-clamp-1">
                              <span className="font-bold text-foreground">• {d.factorNameAr}: </span>
                              <span className="text-muted-foreground">{d.justification}</span>
                            </div>
                          ))}
                        </div>
                      </td>

                      {/* Actions */}
                      <td className="p-3 align-top text-center">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setSelectedEntityForModal(entity)}
                          className="h-8 text-2xs text-primary font-bold gap-1"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          مبررات الترتيب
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
      {/* 4. MODAL: DEEP DIVE INTO AUDIT RISK ASSESSMENT (15 FACTORS & MATH FORMULA) */}
      {/* ========================================================================= */}
      <Dialog open={!!selectedEntityForModal} onOpenChange={(open) => !open && setSelectedEntityForModal(null)}>
        <DialogContent className="max-w-4xl max-h-[85vh] overflow-y-auto text-right p-6 rounded-2xl bg-card border-border">
          {selectedEntityForModal && (
            <div className="space-y-6">
              
              <DialogHeader className="space-y-2 text-right border-b border-border pb-4">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-primary px-2 py-0.5 rounded-md bg-primary/10">
                    {selectedEntityForModal.entityCode} | الترتيب #{selectedEntityForModal.riskRank}
                  </span>
                  {renderPriorityTierBadge(selectedEntityForModal.priorityTier)}
                </div>
                <DialogTitle className="text-lg font-black text-foreground">
                  {selectedEntityForModal.entityName}
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground">
                  {selectedEntityForModal.businessUnit} • الساعات المعتمدة: {selectedEntityForModal.allocatedHoursRecommended} ساعة • التخطيط: {selectedEntityForModal.plannedQuarter}
                </DialogDescription>
              </DialogHeader>

              {/* Rationale & Scoring Equation Overview */}
              <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-2 text-xs">
                <strong className="text-primary font-bold block flex items-center gap-1.5">
                  <Info className="w-4 h-4" />
                  أسباب ومبررات الترتيب الرقابي في خطة المراجعة السنوية:
                </strong>
                <p className="text-foreground leading-relaxed">
                  {selectedEntityForModal.rankingRationale}
                </p>
                <div className="pt-2 border-t border-primary/20 flex items-center justify-between text-2xs text-muted-foreground">
                  <span>الصيغة المعتمدة: مجموع (الدرجة × الوزن) ÷ 100</span>
                  <span className="font-mono font-bold text-primary">
                    الدرجة النهائية: {selectedEntityForModal.totalWeightedScore.toFixed(2)} من 5.0
                  </span>
                </div>
              </div>

              {/* 15 Factors Breakdown Table */}
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-foreground">
                  تفاصيل تقييم المعايير الـ 15 ومصادر الأدلة المعتمدة:
                </h4>
                
                <div className="border border-border rounded-xl overflow-hidden">
                  <table className="w-full text-xs">
                    <thead>
                      <tr className="bg-muted/40 border-b border-border text-muted-foreground font-bold text-right">
                        <th className="p-2.5">المعيار المهني</th>
                        <th className="p-2.5 text-center">الدرجة (1-5)</th>
                        <th className="p-2.5 text-center">الوزن المطبق</th>
                        <th className="p-2.5 text-center">المساهمة</th>
                        <th className="p-2.5">مصدر المعلومة المعتمد</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border text-2xs">
                      {factors.map((f) => {
                        const score = selectedEntityForModal.scores[f.key] || 1;
                        const weight = factorWeights[f.key] || f.defaultWeight;
                        const contribution = Math.round(((score * weight) / 100) * 100) / 100;

                        return (
                          <tr key={f.key} className="hover:bg-muted/20">
                            <td className="p-2.5 font-semibold text-foreground">
                              {f.number}. {f.nameAr}
                            </td>
                            <td className="p-2.5 text-center font-bold">
                              <span
                                className={`px-2 py-0.5 rounded-sm ${
                                  score >= 4
                                    ? "bg-destructive/10 text-destructive font-black"
                                    : score === 3
                                    ? "bg-warning/10 text-warning"
                                    : "bg-success/10 text-success"
                                }`}
                              >
                                {score} / 5
                              </span>
                            </td>
                            <td className="p-2.5 text-center font-mono">{weight}%</td>
                            <td className="p-2.5 text-center font-mono font-bold text-primary">
                              {contribution.toFixed(2)}
                            </td>
                            <td className="p-2.5 text-muted-foreground">
                              {f.dataSource}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              <DialogFooter className="border-t border-border pt-4">
                <Button
                  onClick={() => setSelectedEntityForModal(null)}
                  className="text-xs font-bold bg-primary text-primary-foreground"
                >
                  إغلاق
                </Button>
              </DialogFooter>

            </div>
          )}
        </DialogContent>
      </Dialog>

    </div>
  );
}
