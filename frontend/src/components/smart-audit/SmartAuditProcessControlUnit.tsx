import React, { useState, useMemo } from "react";
import {
  Workflow,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  Flame,
  CheckCircle2,
  Cpu,
  Layers,
  ArrowRight,
  RefreshCw,
  Plus,
  Eye,
  Check,
  X,
  Lock,
  Search,
  Filter,
  Printer,
  ChevronDown,
  Building2,
  Users,
  Calendar,
  Clock,
  ExternalLink,
  SlidersHorizontal,
  Target,
  Scale,
  GitMerge,
  FileText,
  BadgeAlert,
  HelpCircle,
  FolderTree,
  Edit3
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
  ProcessDefinition,
  ProcessStepItem,
  ControlAssessmentItem,
  ControlDeficiencyItem,
  ControlNature,
  ControlAutomation,
  ControlDesignRating,
  WalkthroughStatus,
  OperatingEffectivenessStatus
} from "./smart-audit-types";

import { INITIAL_PROCESS_DEFINITIONS } from "./smart-audit-process-control-mock-data";

export default function SmartAuditProcessControlUnit() {
  const [activeTab, setActiveTab] = useState<string>("process-steps");

  // Processes State
  const [processes, setProcesses] = useState<ProcessDefinition[]>(INITIAL_PROCESS_DEFINITIONS);
  const [selectedProcessId, setSelectedProcessId] = useState<string>(
    INITIAL_PROCESS_DEFINITIONS[0]?.id || "proc-p2p-01"
  );

  // Active Process
  const activeProcess = useMemo(() => {
    return processes.find((p) => p.id === selectedProcessId) || processes[0];
  }, [processes, selectedProcessId]);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [natureFilter, setNatureFilter] = useState<string>("ALL");
  const [automationFilter, setAutomationFilter] = useState<string>("ALL");
  const [designFilter, setDesignFilter] = useState<string>("ALL");

  // Selection for details / editing
  const [selectedStep, setSelectedStep] = useState<ProcessStepItem | null>(null);
  const [selectedControl, setSelectedControl] = useState<ControlAssessmentItem | null>(null);

  // Modals
  const [isAddStepModalOpen, setIsAddStepModalOpen] = useState<boolean>(false);
  const [isAddDeficiencyModalOpen, setIsAddDeficiencyModalOpen] = useState<boolean>(false);
  const [isRunWalkthroughModalOpen, setIsRunWalkthroughModalOpen] = useState<boolean>(false);
  const [isRunToeModalOpen, setIsRunToeModalOpen] = useState<boolean>(false);

  // Form states for Add Step
  const [newStepTitle, setNewStepTitle] = useState<string>("");
  const [newStepDesc, setNewStepDesc] = useState<string>("");
  const [newStepRole, setNewStepRole] = useState<string>("");
  const [newStepDept, setNewStepDept] = useState<string>(activeProcess.department);
  const [newStepInputs, setNewStepInputs] = useState<string>("");
  const [newStepOutputs, setNewStepOutputs] = useState<string>("");
  const [newStepSystem, setNewStepSystem] = useState<string>("Oracle Cloud ERP");
  const [newStepIsControlPoint, setNewStepIsControlPoint] = useState<boolean>(true);
  const [newStepControlPointType, setNewStepControlPointType] = useState<ProcessStepItem["controlPointType"]>("System Validation");

  // Form states for Add Deficiency
  const [newDefTitle, setNewDefTitle] = useState<string>("");
  const [newDefType, setNewDefType] = useState<ControlDeficiencyItem["type"]>("Operating Deficiency");
  const [newDefSeverity, setNewDefSeverity] = useState<ControlDeficiencyItem["severity"]>("Significant Deficiency");
  const [newDefDesc, setNewDefDesc] = useState<string>("");
  const [newDefRootCause, setNewDefRootCause] = useState<string>("");
  const [newDefImpact, setNewDefImpact] = useState<string>("");
  const [newDefCompensating, setNewDefCompensating] = useState<string>("");
  const [newDefAction, setNewDefAction] = useState<string>("");
  const [newDefOwner, setNewDefOwner] = useState<string>("");
  const [newDefTargetDate, setNewDefTargetDate] = useState<string>("2026-05-30");

  // Aggregated metrics for active process
  const metrics = useMemo(() => {
    const totalSteps = activeProcess.steps.length;
    let controlPointsCount = 0;
    const allControls: ControlAssessmentItem[] = [];
    const allDeficiencies: ControlDeficiencyItem[] = [];

    activeProcess.steps.forEach((st) => {
      if (st.isControlPoint) controlPointsCount++;
      st.associatedRisks.forEach((r) => {
        r.associatedControls.forEach((c) => {
          allControls.push(c);
          if (c.deficiencies && c.deficiencies.length > 0) {
            allDeficiencies.push(...c.deficiencies);
          }
        });
      });
    });

    const totalControls = allControls.length;
    const preventiveCount = allControls.filter((c) => c.nature === "Preventive").length;
    const automatedCount = allControls.filter((c) => c.automationType === "Automated").length;
    const adequateDesignCount = allControls.filter((c) => c.designEvaluation.rating === "Adequate").length;
    const effectiveOperatingCount = allControls.filter((c) => c.operatingTesting.status === "Tested - Effective").length;

    const automatedRate = totalControls > 0 ? Math.round((automatedCount / totalControls) * 100) : 0;
    const designAdequacyRate = totalControls > 0 ? Math.round((adequateDesignCount / totalControls) * 100) : 0;
    const operatingEffectivenessRate = totalControls > 0 ? Math.round((effectiveOperatingCount / totalControls) * 100) : 0;

    return {
      totalSteps,
      controlPointsCount,
      totalControls,
      preventiveCount,
      automatedCount,
      automatedRate,
      designAdequacyRate,
      operatingEffectivenessRate,
      allControls,
      allDeficiencies,
    };
  }, [activeProcess]);

  // Flattened Controls for Tab 2 & 3
  const filteredControlsList = useMemo(() => {
    return metrics.allControls.filter((c) => {
      const matchSearch =
        c.controlCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.linkedPolicyOrRequirement.policyName.toLowerCase().includes(searchQuery.toLowerCase());

      const matchNature = natureFilter === "ALL" || c.nature === natureFilter;
      const matchAuto = automationFilter === "ALL" || c.automationType === automationFilter;
      const matchDesign = designFilter === "ALL" || c.designEvaluation.rating === designFilter;

      return matchSearch && matchNature && matchAuto && matchDesign;
    });
  }, [metrics.allControls, searchQuery, natureFilter, automationFilter, designFilter]);

  // Handler to add step
  const handleAddStepSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStepTitle.trim()) return;

    const newStep: ProcessStepItem = {
      id: `step-${Date.now()}`,
      stepNumber: activeProcess.steps.length + 1,
      title: newStepTitle,
      description: newStepDesc,
      responsibleRole: newStepRole || "مسؤول العملية",
      department: newStepDept,
      inputs: newStepInputs ? newStepInputs.split(",").map((s) => s.trim()) : ["مستندات تشغيلية"],
      outputs: newStepOutputs ? newStepOutputs.split(",").map((s) => s.trim()) : ["مخرجات العملية المعتمدة"],
      systemsUsed: [{ name: newStepSystem, type: "ERP" }],
      isControlPoint: newStepIsControlPoint,
      controlPointType: newStepIsControlPoint ? newStepControlPointType : undefined,
      associatedRisks: [],
    };

    setProcesses((prev) =>
      prev.map((p) =>
        p.id === activeProcess.id ? { ...p, steps: [...p.steps, newStep] } : p
      )
    );

    setIsAddStepModalOpen(false);
    setNewStepTitle("");
    setNewStepDesc("");
    setNewStepInputs("");
    setNewStepOutputs("");
  };

  // Handler to add deficiency
  const handleAddDeficiencySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newDefTitle.trim() || !selectedControl) return;

    const newDef: ControlDeficiencyItem = {
      id: `def-${Date.now()}`,
      deficiencyCode: `GAP-${selectedControl.controlCode}-${Math.floor(10 + Math.random() * 90)}`,
      type: newDefType,
      severity: newDefSeverity,
      severityAr:
        newDefSeverity === "Material Weakness"
          ? "ضعف جوهري"
          : newDefSeverity === "Significant Deficiency"
          ? "قصور رقابي معتبر"
          : newDefSeverity === "Control Deficiency"
          ? "قصور رقابي تشغيلي"
          : "ملاحظة إرشادية",
      title: newDefTitle,
      description: newDefDesc,
      rootCause: newDefRootCause,
      potentialImpact: newDefImpact,
      compensatingControls: newDefCompensating || "لا توجد ضوابط معوضة بديلة",
      recommendedAction: newDefAction,
      responsibleActionOwner: newDefOwner || selectedControl.controlOwner,
      targetRemediationDate: newDefTargetDate,
      status: "Open",
    };

    setProcesses((prev) =>
      prev.map((proc) => {
        if (proc.id !== activeProcess.id) return proc;
        return {
          ...proc,
          steps: proc.steps.map((st) => ({
            ...st,
            associatedRisks: st.associatedRisks.map((r) => ({
              ...r,
              associatedControls: r.associatedControls.map((c) =>
                c.id === selectedControl.id
                  ? { ...c, deficiencies: [newDef, ...(c.deficiencies || [])] }
                  : c
              ),
            })),
          })),
        };
      })
    );

    setIsAddDeficiencyModalOpen(false);
    setNewDefTitle("");
    setNewDefDesc("");
    setNewDefRootCause("");
    setNewDefImpact("");
    setNewDefAction("");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HEADER & PROCESS SELECTOR BAR */}
      {/* ========================================================================= */}
      <div className="p-6 md:p-8 rounded-2xl border border-border bg-card shadow-xs space-y-6">
        
        {/* Top Badges & Utilities */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="px-3.5 py-1 text-xs font-bold rounded-full border-primary/30 bg-primary/5 text-primary flex items-center gap-1.5">
              <Workflow className="w-3.5 h-3.5" />
              الوحدة التاسعة: توثيق العمليات وتقييم الرقابة الداخلية (Process Understanding & Control Evaluation)
            </Badge>
            <Badge variant="secondary" className="text-2xs font-mono hidden sm:inline-flex">
              COSO Internal Control 2013 • IIA Standard 2200
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={() => setIsAddStepModalOpen(true)}
              size="sm"
              className="gap-2 text-xs bg-primary text-primary-foreground font-bold shadow-xs h-9"
            >
              <Plus className="w-3.5 h-3.5" />
              إضافة خطوة جديدة في العملية
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              className="gap-1.5 text-xs border-border hover:bg-muted font-medium h-9"
            >
              <Printer className="w-3.5 h-3.5 text-muted-foreground" />
              طباعة تقرير الفحص الرقابي
            </Button>
          </div>
        </div>

        {/* Process Dropdown Selector & Headline */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-border">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">
                {activeProcess.code}
              </span>
              <span className="text-xs text-muted-foreground font-medium">
                الإصدار: {activeProcess.version} • آخر تحديث: {activeProcess.lastUpdated}
              </span>
              <Badge variant="outline" className="text-2xs border-success/40 text-success bg-success/10 font-bold">
                {activeProcess.status === "Verified" ? "عملية مدققة ومطابقة" : "قيد المراجعة الميدانية"}
              </Badge>
            </div>
            <h2 className="text-xl md:text-2xl font-black text-foreground">
              {activeProcess.name}
            </h2>
            <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
              🎯 <strong className="text-foreground">الهدف الرقابي للعملية:</strong> {activeProcess.objective}
            </p>
          </div>

          {/* Process Switcher Dropdown */}
          <div className="flex-shrink-0 w-full sm:w-72 space-y-1">
            <label className="text-2xs font-bold text-muted-foreground block">
              اختيار دورة العمل المفحوصة (Process Catalog):
            </label>
            <select
              value={selectedProcessId}
              onChange={(e) => setSelectedProcessId(e.target.value)}
              className="w-full text-xs h-10 rounded-xl border border-input bg-background px-3 font-semibold text-foreground focus:ring-2 focus:ring-primary/20"
            >
              {processes.map((proc) => (
                <option key={proc.id} value={proc.id}>
                  {proc.code} – {proc.name}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Process Scope & Responsible Bar */}
        <div className="p-4 rounded-xl border border-border bg-muted/20 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span className="text-muted-foreground">الإدارة المعنية:</span>
            <strong className="text-foreground">{activeProcess.department}</strong>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span className="text-muted-foreground">مالك العملية:</span>
            <strong className="text-foreground">{activeProcess.owner}</strong>
          </div>
          <div className="flex items-center gap-2">
            <Scale className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            <span className="text-muted-foreground">النطاق المعتمد:</span>
            <span className="text-foreground line-clamp-1">{activeProcess.scope}</span>
          </div>
        </div>

        {/* Quick KPI Metric Counters */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          
          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">خطوات العملية</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-foreground">{metrics.totalSteps}</span>
              <span className="text-2xs font-semibold text-primary">متسلسلة</span>
            </div>
            <Progress value={100} className="h-1 bg-muted" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">نقاط الرقابة الحرجة</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-foreground">{metrics.controlPointsCount}</span>
              <Badge variant="outline" className="text-3xs font-mono border-primary/30 text-primary">Gates</Badge>
            </div>
            <Progress value={(metrics.controlPointsCount / (metrics.totalSteps || 1)) * 100} className="h-1" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">الضوابط المفحوصة</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-foreground">{metrics.totalControls}</span>
              <span className="text-2xs text-muted-foreground">ضابط رقابي</span>
            </div>
            <Progress value={100} className="h-1" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">معدل الأتمتة الرقابية</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-primary">{metrics.automatedRate}%</span>
              <Badge variant="secondary" className="text-3xs font-bold">IT-Engine</Badge>
            </div>
            <Progress value={metrics.automatedRate} className="h-1" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">سلامة تصميم الضوابط</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-success">{metrics.designAdequacyRate}%</span>
              <span className="text-2xs font-bold text-success">Adequate</span>
            </div>
            <Progress value={metrics.designAdequacyRate} className="h-1" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">الفجوات ونقاط الضعف</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-destructive">{metrics.allDeficiencies.length}</span>
              <Badge variant="outline" className="text-3xs font-bold border-destructive/30 text-destructive bg-destructive/10">
                Gaps
              </Badge>
            </div>
            <Progress value={metrics.allDeficiencies.length > 0 ? 100 : 0} className="h-1" />
          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* 2. SUB-TABS NAVIGATION */}
      {/* ========================================================================= */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full space-y-6">
        
        <TabsList className="w-full justify-start h-12 bg-muted/30 p-1 rounded-xl border border-border gap-1 overflow-x-auto no-scrollbar">
          
          <TabsTrigger
            value="process-steps"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <Layers className="w-3.5 h-3.5 text-primary" />
            المسار المتسلسل للخطوات والأنظمة والمدخلات/المخرجات
          </TabsTrigger>

          <TabsTrigger
            value="rcm-matrix"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-primary" />
            مصفوفة المخاطر والضوابط ومطابقة السياسات (RCM)
          </TabsTrigger>

          <TabsTrigger
            value="design-walkthrough"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
            تقييم التصميم والجولات الاستطلاعية (Walkthrough)
          </TabsTrigger>

          <TabsTrigger
            value="operating-testing"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <Target className="w-3.5 h-3.5 text-primary" />
            اختبار الفاعلية التشغيلية والعينات الإحصائية (TOE)
          </TabsTrigger>

          <TabsTrigger
            value="deficiencies-gaps"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-destructive" />
            سجل نقاط الضعف والفجوات الرقابية ({metrics.allDeficiencies.length})
          </TabsTrigger>

          <TabsTrigger
            value="policy-traceability"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <Scale className="w-3.5 h-3.5 text-primary" />
            خريطة التتبع المرجعي للسياسات والمعايير
          </TabsTrigger>

        </TabsList>

        {/* ======================================================================= */}
        {/* TAB 1: SEQUENTIAL PROCESS STEPS & SYSTEMS & INPUTS/OUTPUTS */}
        {/* ======================================================================= */}
        <TabsContent value="process-steps" className="space-y-6">
          
          <div className="space-y-4">
            {activeProcess.steps.map((step) => {
              const totalStepRisks = step.associatedRisks.length;
              let stepControlsCount = 0;
              step.associatedRisks.forEach((r) => {
                stepControlsCount += r.associatedControls.length;
              });

              return (
                <Card key={step.id} className="border-border hover:border-primary/40 transition-all overflow-hidden shadow-xs">
                  <div className="p-5 md:p-6 space-y-4">
                    
                    {/* Step Header */}
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      
                      <div className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-xl bg-primary text-primary-foreground font-black flex items-center justify-center text-sm flex-shrink-0 mt-0.5">
                          {step.stepNumber}
                        </div>
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="text-base font-bold text-foreground">
                              {step.title}
                            </h3>
                            {step.isControlPoint && (
                              <Badge variant="outline" className="text-3xs font-bold border-primary/40 text-primary bg-primary/10 flex items-center gap-1">
                                <Lock className="w-3 h-3" />
                                نقطة رقابة: {step.controlPointType}
                              </Badge>
                            )}
                          </div>
                          <p className="text-xs md:text-sm text-muted-foreground leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>

                      {/* Step Roles Badge */}
                      <div className="flex-shrink-0 space-y-1 text-left md:text-right">
                        <div className="text-2xs text-muted-foreground font-semibold">المسؤول عن التنفيذ (RACI):</div>
                        <Badge variant="secondary" className="text-xs font-bold">
                          {step.responsibleRole}
                        </Badge>
                        <span className="text-3xs text-muted-foreground block">{step.department}</span>
                      </div>

                    </div>

                    {/* Inputs & Outputs & Systems Used Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-3 border-t border-border">
                      
                      {/* Inputs */}
                      <div className="p-3 rounded-xl border border-border bg-muted/20 space-y-2">
                        <span className="text-2xs font-bold text-muted-foreground flex items-center gap-1.5">
                          <FolderTree className="w-3.5 h-3.5 text-primary" />
                          المدخلات (Inputs):
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {step.inputs.map((inp, idx) => (
                            <span key={idx} className="text-2xs font-medium px-2 py-0.5 rounded-md bg-background border border-border text-foreground">
                              📥 {inp}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Outputs */}
                      <div className="p-3 rounded-xl border border-border bg-muted/20 space-y-2">
                        <span className="text-2xs font-bold text-muted-foreground flex items-center gap-1.5">
                          <FileText className="w-3.5 h-3.5 text-success" />
                          المخرجات (Outputs):
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {step.outputs.map((out, idx) => (
                            <span key={idx} className="text-2xs font-medium px-2 py-0.5 rounded-md bg-background border border-border text-foreground">
                              📤 {out}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Systems Used */}
                      <div className="p-3 rounded-xl border border-border bg-muted/20 space-y-2">
                        <span className="text-2xs font-bold text-muted-foreground flex items-center gap-1.5">
                          <Cpu className="w-3.5 h-3.5 text-info" />
                          الأنظمة المستخدمة (Systems):
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {step.systemsUsed.map((sys, idx) => (
                            <span key={idx} className="text-2xs font-medium px-2 py-0.5 rounded-md bg-background border border-border text-foreground flex items-center gap-1">
                              💻 <strong className="text-foreground">{sys.name}</strong>
                              {sys.module && <span className="text-muted-foreground font-mono">({sys.module})</span>}
                            </span>
                          ))}
                        </div>
                      </div>

                    </div>

                    {/* Associated Risks & Controls for this step */}
                    <div className="pt-2 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-2xs font-bold text-muted-foreground uppercase tracking-wider">
                          المخاطر والضوابط الرقابية المصممة لهذه الخطوة:
                        </span>
                        <div className="flex items-center gap-2 text-2xs font-mono text-muted-foreground">
                          <span>{totalStepRisks} مخاطر</span>
                          <span>•</span>
                          <span>{stepControlsCount} ضوابط</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        {step.associatedRisks.map((risk) => (
                          <div key={risk.id} className="p-3.5 rounded-xl border border-border bg-card space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-2xs font-bold text-destructive bg-destructive/10 px-1.5 py-0.5 rounded-md">
                                  {risk.riskCode}
                                </span>
                                <strong className="text-xs text-foreground">{risk.riskTitle}</strong>
                                <Badge variant="outline" className="text-3xs border-destructive/30 text-destructive">
                                  خطر {risk.inherentSeverity}
                                </Badge>
                              </div>
                              <span className="text-2xs text-muted-foreground">تصنيف الخطر: {risk.riskCategoryAr}</span>
                            </div>

                            <p className="text-2xs text-muted-foreground leading-relaxed">
                              {risk.riskDescription}
                            </p>

                            {/* Controls Linked */}
                            <div className="space-y-1.5 pt-2 border-t border-border/60">
                              <span className="text-3xs font-bold text-primary block">الضوابط الرقابية المعالجة للخطر:</span>
                              {risk.associatedControls.map((ctl) => (
                                <div key={ctl.id} className="p-2.5 rounded-lg border border-border bg-muted/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                                  <div className="space-y-0.5">
                                    <div className="flex items-center gap-2">
                                      <span className="font-mono text-2xs font-bold text-primary">{ctl.controlCode}</span>
                                      <strong className="text-foreground">{ctl.title}</strong>
                                    </div>
                                    <p className="text-2xs text-muted-foreground line-clamp-1">
                                      {ctl.description}
                                    </p>
                                  </div>

                                  <div className="flex items-center gap-2 flex-shrink-0">
                                    <Badge variant="outline" className="text-3xs font-semibold">
                                      {ctl.natureAr}
                                    </Badge>
                                    <Badge
                                      variant="outline"
                                      className={`text-3xs font-semibold ${
                                        ctl.automationType === "Automated"
                                          ? "border-primary/30 text-primary bg-primary/5"
                                          : "border-border text-muted-foreground"
                                      }`}
                                    >
                                      {ctl.automationTypeAr}
                                    </Badge>
                                    <Badge
                                      variant="outline"
                                      className={`text-3xs font-bold ${
                                        ctl.designEvaluation.rating === "Adequate"
                                          ? "border-success/30 text-success bg-success/5"
                                          : "border-warning/30 text-warning bg-warning/5"
                                      }`}
                                    >
                                      تصميم {ctl.designEvaluation.ratingAr}
                                    </Badge>
                                  </div>
                                </div>
                              ))}
                            </div>

                          </div>
                        ))}
                      </div>

                    </div>

                  </div>
                </Card>
              );
            })}
          </div>

        </TabsContent>

        {/* ======================================================================= */}
        {/* TAB 2: RCM MATRIX & POLICY TRACEABILITY */}
        {/* ======================================================================= */}
        <TabsContent value="rcm-matrix" className="space-y-6">
          
          {/* Action & Filter Bar */}
          <div className="p-4 rounded-xl border border-border bg-card/60 space-y-3">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 absolute right-3 top-3 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="بحث في كود الضابط، العنوان، السياسة..."
                  className="pr-9 h-10 text-xs rounded-xl"
                />
              </div>

              {/* Filters */}
              <div className="grid grid-cols-3 gap-2 w-full md:w-auto">
                <select
                  value={natureFilter}
                  onChange={(e) => setNatureFilter(e.target.value)}
                  className="text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="ALL">كافة أنواع الطبيعة</option>
                  <option value="Preventive">وقائي (Preventive)</option>
                  <option value="Detective">كاشف (Detective)</option>
                  <option value="Corrective">تصحيحي (Corrective)</option>
                </select>

                <select
                  value={automationFilter}
                  onChange={(e) => setAutomationFilter(e.target.value)}
                  className="text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="ALL">كافة مستويات الأتمتة</option>
                  <option value="Automated">آلي (Automated)</option>
                  <option value="Semi-Automated (IT-Dependent)">شبه آلي (IT-Dependent)</option>
                  <option value="Manual">يدوي (Manual)</option>
                </select>

                <select
                  value={designFilter}
                  onChange={(e) => setDesignFilter(e.target.value)}
                  className="text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="ALL">كافة تقييمات التصميم</option>
                  <option value="Adequate">سليم ومناسب</option>
                  <option value="Needs Improvement">يحتاج تحسين</option>
                  <option value="Inadequate">غير مناسب</option>
                </select>
              </div>
            </div>
          </div>

          {/* RCM Table */}
          <Card className="border-border shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-muted/40 border-b border-border text-muted-foreground font-bold text-right">
                    <th className="p-3.5">كود الضابط وعنوانه</th>
                    <th className="p-3.5">الوصف الإجرائي</th>
                    <th className="p-3.5 text-center">طبيعة الضابط</th>
                    <th className="p-3.5 text-center">الأتمتة والتكرار</th>
                    <th className="p-3.5">السياسة أو المعيار المرجعي</th>
                    <th className="p-3.5 text-center">تقييم التصميم</th>
                    <th className="p-3.5 text-center">الجولة الاستطلاعية</th>
                    <th className="p-3.5 text-center">الفاعلية التشغيلية</th>
                    <th className="p-3.5 text-center">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredControlsList.map((ctl) => (
                    <tr key={ctl.id} className="hover:bg-muted/20 transition-colors">
                      
                      {/* Code & Title */}
                      <td className="p-3.5 align-top max-w-[200px]">
                        <span className="font-mono text-2xs font-bold text-primary px-1.5 py-0.5 rounded-md bg-primary/10">
                          {ctl.controlCode}
                        </span>
                        <div className="font-bold text-foreground mt-1 line-clamp-2">
                          {ctl.title}
                        </div>
                        <span className="text-3xs text-muted-foreground block mt-0.5">
                          المسؤول: {ctl.controlOwner}
                        </span>
                      </td>

                      {/* Description */}
                      <td className="p-3.5 align-top max-w-xs">
                        <p className="text-muted-foreground leading-relaxed line-clamp-3">
                          {ctl.description}
                        </p>
                      </td>

                      {/* Nature */}
                      <td className="p-3.5 align-top text-center">
                        <Badge
                          variant="outline"
                          className={`text-3xs font-bold ${
                            ctl.nature === "Preventive"
                              ? "border-primary/30 text-primary bg-primary/5"
                              : ctl.nature === "Detective"
                              ? "border-info/30 text-info bg-info/5"
                              : "border-warning/30 text-warning bg-warning/5"
                          }`}
                        >
                          {ctl.natureAr}
                        </Badge>
                      </td>

                      {/* Automation & Frequency */}
                      <td className="p-3.5 align-top text-center">
                        <div className="space-y-1">
                          <Badge
                            variant="outline"
                            className={`text-3xs font-semibold ${
                              ctl.automationType === "Automated"
                                ? "border-primary/40 text-primary bg-primary/10"
                                : "border-border text-foreground"
                            }`}
                          >
                            {ctl.automationTypeAr}
                          </Badge>
                          <span className="text-3xs text-muted-foreground block font-mono">
                            {ctl.frequencyAr}
                          </span>
                        </div>
                      </td>

                      {/* Linked Policy */}
                      <td className="p-3.5 align-top max-w-[220px]">
                        <div className="space-y-0.5">
                          <strong className="text-foreground text-2xs block line-clamp-1">
                            📜 {ctl.linkedPolicyOrRequirement.policyName}
                          </strong>
                          <span className="text-3xs text-muted-foreground block line-clamp-1">
                            {ctl.linkedPolicyOrRequirement.articleOrClause}
                          </span>
                          <span className="text-3xs font-mono text-primary block">
                            Ref: {ctl.linkedPolicyOrRequirement.referenceCode}
                          </span>
                        </div>
                      </td>

                      {/* Design Rating */}
                      <td className="p-3.5 align-top text-center">
                        <Badge
                          variant="outline"
                          className={`text-3xs font-bold ${
                            ctl.designEvaluation.rating === "Adequate"
                              ? "border-success/30 text-success bg-success/10"
                              : "border-warning/30 text-warning bg-warning/10"
                          }`}
                        >
                          {ctl.designEvaluation.ratingAr}
                        </Badge>
                      </td>

                      {/* Walkthrough */}
                      <td className="p-3.5 align-top text-center">
                        <Badge
                          variant="outline"
                          className={`text-3xs ${
                            ctl.implementationWalkthrough.isWalkthroughPassed
                              ? "border-success/30 text-success bg-success/5"
                              : "border-destructive/30 text-destructive bg-destructive/5 font-bold"
                          }`}
                        >
                          {ctl.implementationWalkthrough.statusAr}
                        </Badge>
                      </td>

                      {/* Operating Testing */}
                      <td className="p-3.5 align-top text-center">
                        <Badge
                          variant="outline"
                          className={`text-3xs ${
                            ctl.operatingTesting.status === "Tested - Effective"
                              ? "border-success/30 text-success bg-success/5 font-bold"
                              : "border-destructive/30 text-destructive bg-destructive/5 font-bold"
                          }`}
                        >
                          {ctl.operatingTesting.statusAr}
                        </Badge>
                      </td>

                      {/* Action */}
                      <td className="p-3.5 align-top text-center">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setSelectedControl(ctl)}
                          className="h-8 text-xs gap-1 border-border"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>فحص</span>
                        </Button>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

        </TabsContent>

        {/* ======================================================================= */}
        {/* TAB 3: DESIGN EVALUATION & WALKTHROUGH STUDIO */}
        {/* ======================================================================= */}
        <TabsContent value="design-walkthrough" className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {metrics.allControls.map((ctl) => (
              <Card key={ctl.id} className="border-border shadow-xs overflow-hidden">
                <CardHeader className="bg-muted/20 border-b border-border p-5">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                      {ctl.controlCode}
                    </span>
                    <Badge
                      variant="outline"
                      className={`text-xs font-bold ${
                        ctl.designEvaluation.rating === "Adequate"
                          ? "border-success/40 text-success bg-success/10"
                          : "border-warning/40 text-warning bg-warning/10"
                      }`}
                    >
                      تقييم التصميم: {ctl.designEvaluation.ratingAr}
                    </Badge>
                  </div>
                  <CardTitle className="text-base font-bold text-foreground mt-2">
                    {ctl.title}
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground">
                    المسؤول الرقابي: {ctl.controlOwner} • {ctl.automationTypeAr}
                  </CardDescription>
                </CardHeader>

                <CardContent className="p-5 space-y-5">
                  
                  {/* Design 4-Criteria Checklist */}
                  <div className="space-y-2">
                    <span className="text-2xs font-bold text-muted-foreground uppercase tracking-wider block">
                      فحص معايير تصميم الضابط (Design Adequacy Criteria):
                    </span>
                    
                    <div className="grid grid-cols-2 gap-2 text-2xs">
                      
                      <div className={`p-2.5 rounded-lg border flex items-center gap-2 ${
                        ctl.designEvaluation.criteriaChecked.segregationOfDuties
                          ? "border-success/30 bg-success/5 text-foreground"
                          : "border-destructive/30 bg-destructive/5 text-destructive font-bold"
                      }`}>
                        {ctl.designEvaluation.criteriaChecked.segregationOfDuties ? (
                          <Check className="w-3.5 h-3.5 text-success" />
                        ) : (
                          <X className="w-3.5 h-3.5 text-destructive" />
                        )}
                        <span>فصل المهام (SoD)</span>
                      </div>

                      <div className={`p-2.5 rounded-lg border flex items-center gap-2 ${
                        ctl.designEvaluation.criteriaChecked.clearAuthorityLevel
                          ? "border-success/30 bg-success/5 text-foreground"
                          : "border-destructive/30 bg-destructive/5 text-destructive font-bold"
                      }`}>
                        {ctl.designEvaluation.criteriaChecked.clearAuthorityLevel ? (
                          <Check className="w-3.5 h-3.5 text-success" />
                        ) : (
                          <X className="w-3.5 h-3.5 text-destructive" />
                        )}
                        <span>وضوح الصلاحيات (DoA)</span>
                      </div>

                      <div className={`p-2.5 rounded-lg border flex items-center gap-2 ${
                        ctl.designEvaluation.criteriaChecked.appropriateTimeliness
                          ? "border-success/30 bg-success/5 text-foreground"
                          : "border-destructive/30 bg-destructive/5 text-destructive font-bold"
                      }`}>
                        {ctl.designEvaluation.criteriaChecked.appropriateTimeliness ? (
                          <Check className="w-3.5 h-3.5 text-success" />
                        ) : (
                          <X className="w-3.5 h-3.5 text-destructive" />
                        )}
                        <span>التوقيت المناسب لمعالجة الخطر</span>
                      </div>

                      <div className={`p-2.5 rounded-lg border flex items-center gap-2 ${
                        ctl.designEvaluation.criteriaChecked.evidenceVerifiability
                          ? "border-success/30 bg-success/5 text-foreground"
                          : "border-destructive/30 bg-destructive/5 text-destructive font-bold"
                      }`}>
                        {ctl.designEvaluation.criteriaChecked.evidenceVerifiability ? (
                          <Check className="w-3.5 h-3.5 text-success" />
                        ) : (
                          <X className="w-3.5 h-3.5 text-destructive" />
                        )}
                        <span>دليل قابل للتحقق والتدقيق</span>
                      </div>

                    </div>
                  </div>

                  {/* Auditor Design Notes */}
                  <div className="p-3 rounded-xl border border-border bg-muted/20 text-xs space-y-1">
                    <span className="text-3xs font-bold text-muted-foreground block">
                      رأي المراجع في التصميم ({ctl.designEvaluation.evaluatedBy} - {ctl.designEvaluation.evaluatedDate}):
                    </span>
                    <p className="text-foreground/90 leading-relaxed font-medium">
                      {ctl.designEvaluation.designComment}
                    </p>
                  </div>

                  {/* Implementation Walkthrough Section */}
                  <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-primary flex items-center gap-1.5">
                        <FootprintsIcon className="w-4 h-4" />
                        نتائج الجولة الاستطلاعية وفحص التطبيق (Walkthrough Test):
                      </span>
                      <Badge
                        variant="outline"
                        className={`text-2xs font-bold ${
                          ctl.implementationWalkthrough.isWalkthroughPassed
                            ? "border-success/40 text-success bg-success/10"
                            : "border-destructive/40 text-destructive bg-destructive/10"
                        }`}
                      >
                        {ctl.implementationWalkthrough.statusAr}
                      </Badge>
                    </div>

                    <div className="space-y-1 text-2xs text-foreground/90">
                      <div>
                        <strong className="text-foreground">أسلوب الفحص:</strong> {ctl.implementationWalkthrough.walkthroughMethod}
                      </div>
                      <div>
                        <strong className="text-foreground">المعاملة المختبرة:</strong> {ctl.implementationWalkthrough.sampleTransactionRef}
                      </div>
                      <p className="text-muted-foreground pt-1 leading-relaxed">
                        📝 <strong className="text-foreground">ملاحظات الفحص الميداني:</strong> {ctl.implementationWalkthrough.walkthroughNotes}
                      </p>
                    </div>
                  </div>

                </CardContent>
              </Card>
            ))}
          </div>

        </TabsContent>

        {/* ======================================================================= */}
        {/* TAB 4: OPERATING EFFECTIVENESS TESTING (TOE) */}
        {/* ======================================================================= */}
        <TabsContent value="operating-testing" className="space-y-6">
          
          <div className="p-4 md:p-6 rounded-2xl border border-border bg-card space-y-3">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <Target className="w-4 h-4 text-primary" />
              اختبار الفاعلية التشغيلية للضوابط الرقابية (Testing of Operating Effectiveness - TOE)
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              تقييم استمرارية فاعلية الضابط وتطبيقه دون انقطاع عبر الفترة محل الفحص بالاعتماد على العينات الإحصائية (Statistical Sampling) أو التدقيق الشامل بالذكاء الاصطناعي (Full Population CAATs).
            </p>
          </div>

          <div className="space-y-4">
            {metrics.allControls.map((ctl) => {
              const hasExceptions = ctl.operatingTesting.exceptionsCount > 0;
              return (
                <Card key={ctl.id} className="border-border shadow-xs overflow-hidden">
                  <div className="p-5 md:p-6 space-y-4">
                    
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-border">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                            {ctl.controlCode}
                          </span>
                          <h4 className="text-sm md:text-base font-bold text-foreground">
                            {ctl.title}
                          </h4>
                        </div>
                        <span className="text-xs text-muted-foreground">
                          طريقة الاختبار: {ctl.operatingTesting.testingMethod} • الفاحص: {ctl.operatingTesting.testerName}
                        </span>
                      </div>

                      <Badge
                        variant="outline"
                        className={`text-xs font-bold px-3 py-1 ${
                          ctl.operatingTesting.status === "Tested - Effective"
                            ? "border-success/40 text-success bg-success/10"
                            : "border-destructive/40 text-destructive bg-destructive/10"
                        }`}
                      >
                        {ctl.operatingTesting.statusAr}
                      </Badge>
                    </div>

                    {/* Stats Grid for TOE */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                      <div className="p-3 rounded-xl border border-border bg-muted/20">
                        <span className="text-3xs text-muted-foreground block">حجم المجتمع (Population)</span>
                        <strong className="text-lg font-black text-foreground font-mono">
                          {ctl.operatingTesting.populationSize.toLocaleString()}
                        </strong>
                      </div>

                      <div className="p-3 rounded-xl border border-border bg-muted/20">
                        <span className="text-3xs text-muted-foreground block">حجم العينة المفحوصة (Sample)</span>
                        <strong className="text-lg font-black text-primary font-mono">
                          {ctl.operatingTesting.sampleSize.toLocaleString()}
                        </strong>
                      </div>

                      <div className="p-3 rounded-xl border border-border bg-muted/20">
                        <span className="text-3xs text-muted-foreground block">الانحرافات والاستثناءات</span>
                        <strong className={`text-lg font-black font-mono ${hasExceptions ? "text-destructive" : "text-success"}`}>
                          {ctl.operatingTesting.exceptionsCount}
                        </strong>
                      </div>

                      <div className="p-3 rounded-xl border border-border bg-muted/20">
                        <span className="text-3xs text-muted-foreground block">معدل الانحراف (Deviation Rate)</span>
                        <strong className={`text-lg font-black font-mono ${hasExceptions ? "text-destructive" : "text-success"}`}>
                          {ctl.operatingTesting.deviationRate}%
                        </strong>
                      </div>
                    </div>

                    {/* Conclusion text */}
                    <div className={`p-4 rounded-xl border text-xs leading-relaxed ${
                      hasExceptions
                        ? "border-destructive/30 bg-destructive/5 text-foreground"
                        : "border-success/30 bg-success/5 text-foreground"
                    }`}>
                      <strong className="block mb-1 font-bold">خلاصة واستنتاج الاختبار الميداني:</strong>
                      <p className="text-muted-foreground">{ctl.operatingTesting.testResultConclusion}</p>
                    </div>

                  </div>
                </Card>
              );
            })}
          </div>

        </TabsContent>

        {/* ======================================================================= */}
        {/* TAB 5: CONTROL DEFICIENCIES & GAPS REGISTER */}
        {/* ======================================================================= */}
        <TabsContent value="deficiencies-gaps" className="space-y-6">
          
          <div className="p-6 rounded-2xl border border-border bg-card flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                <h3 className="text-base font-bold text-foreground">
                  سجل نقاط الضعف والفجوات الرقابية (Deficiencies & Control Gaps)
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                حصر وتوثيق شامل لكافة العيوب التصميمية وفجوات التطبيق والقصور التشغيلي المكتشف خلال فحص العملية.
              </p>
            </div>

            <Button
              onClick={() => {
                setSelectedControl(metrics.allControls[0]);
                setIsAddDeficiencyModalOpen(true);
              }}
              size="sm"
              className="gap-2 text-xs bg-destructive text-destructive-foreground font-bold shadow-xs flex-shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              تسجيل فجوة رقابية جديدة
            </Button>
          </div>

          <div className="space-y-4">
            {metrics.allDeficiencies.length === 0 ? (
              <div className="p-12 text-center border border-dashed border-border rounded-2xl bg-card space-y-2">
                <CheckCircle2 className="w-8 h-8 text-success mx-auto" />
                <h4 className="text-sm font-bold text-foreground">لا توجد فجوات رقابية مسجلة في هذه العملية</h4>
                <p className="text-xs text-muted-foreground">كافة الضوابط المفحوصة مطبقة بفاعلية وبدون قصور جوهري.</p>
              </div>
            ) : (
              metrics.allDeficiencies.map((def) => (
                <Card key={def.id} className="border-border shadow-xs overflow-hidden">
                  <div className="p-5 md:p-6 space-y-4">
                    
                    {/* Header */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-bold text-destructive bg-destructive/10 px-2 py-0.5 rounded-md">
                          {def.deficiencyCode}
                        </span>
                        <h4 className="text-sm md:text-base font-bold text-foreground">
                          {def.title}
                        </h4>
                      </div>

                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-3xs font-bold">
                          نوع الخلل: {def.type}
                        </Badge>
                        <Badge
                          variant="outline"
                          className="text-3xs font-bold border-destructive/40 text-destructive bg-destructive/10"
                        >
                          {def.severityAr}
                        </Badge>
                      </div>
                    </div>

                    {/* Def Details */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                      
                      <div className="space-y-2">
                        <div>
                          <strong className="text-foreground block mb-0.5">وصف القصور الرقابي:</strong>
                          <p className="text-muted-foreground leading-relaxed">{def.description}</p>
                        </div>
                        <div>
                          <strong className="text-foreground block mb-0.5">السبب الجذري (Root Cause):</strong>
                          <p className="text-muted-foreground leading-relaxed">🔍 {def.rootCause}</p>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <div>
                          <strong className="text-foreground block mb-0.5">الأثر المحتمل (Potential Impact):</strong>
                          <p className="text-destructive font-medium leading-relaxed">⚠️ {def.potentialImpact}</p>
                        </div>
                        <div>
                          <strong className="text-foreground block mb-0.5">الضوابط المعوضة القائمة:</strong>
                          <p className="text-muted-foreground leading-relaxed">🛡️ {def.compensatingControls}</p>
                        </div>
                      </div>

                    </div>

                    {/* Remediation Action Plan */}
                    <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs">
                      <div className="space-y-1">
                        <strong className="text-primary block font-bold">الإجراء التصحيحي الموصى به:</strong>
                        <p className="text-foreground/90 leading-relaxed font-medium">
                          {def.recommendedAction}
                        </p>
                      </div>

                      <div className="flex-shrink-0 space-y-1 text-left md:text-right">
                        <span className="text-3xs text-muted-foreground block">المسؤول عن التنفيذ:</span>
                        <strong className="text-foreground block">{def.responsibleActionOwner}</strong>
                        <span className="text-3xs text-primary font-mono block">الاستحقاق: {def.targetRemediationDate}</span>
                      </div>
                    </div>

                  </div>
                </Card>
              ))
            )}
          </div>

        </TabsContent>

        {/* ======================================================================= */}
        {/* TAB 6: POLICY & REGULATORY TRACEABILITY MAP */}
        {/* ======================================================================= */}
        <TabsContent value="policy-traceability" className="space-y-6">
          
          <div className="p-6 rounded-2xl border border-border bg-card space-y-2">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <Scale className="w-4 h-4 text-primary" />
              خريطة التتبع المرجعي للسياسات والمعايير (Policy & Regulatory Traceability)
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              ربط كل ضابط رقابي في العملية بالنصوص النظامية الحاكمة والسياسات الداخلية ولوائح الحوكمة وإطار COSO للرقابة الداخلية.
            </p>
          </div>

          <Card className="border-border shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-muted/40 border-b border-border text-muted-foreground font-bold text-right">
                    <th className="p-3.5">الضابط الرقابي</th>
                    <th className="p-3.5">السياسة أو اللائحة الداخلية</th>
                    <th className="p-3.5">المادة أو البند المحدد</th>
                    <th className="p-3.5">كود المرجع</th>
                    <th className="p-3.5">المعيار التنظيمي الخارجي</th>
                    <th className="p-3.5 text-center">حالة الامتثال</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {metrics.allControls.map((ctl) => (
                    <tr key={ctl.id} className="hover:bg-muted/20 transition-colors">
                      
                      <td className="p-3.5 align-top">
                        <span className="font-mono text-2xs font-bold text-primary block">
                          {ctl.controlCode}
                        </span>
                        <strong className="text-foreground text-xs block">{ctl.title}</strong>
                      </td>

                      <td className="p-3.5 align-top max-w-[200px]">
                        <span className="text-foreground font-semibold block">
                          {ctl.linkedPolicyOrRequirement.policyName}
                        </span>
                      </td>

                      <td className="p-3.5 align-top max-w-[200px]">
                        <span className="text-muted-foreground block">
                          {ctl.linkedPolicyOrRequirement.articleOrClause}
                        </span>
                      </td>

                      <td className="p-3.5 align-top font-mono text-2xs text-primary">
                        {ctl.linkedPolicyOrRequirement.referenceCode}
                      </td>

                      <td className="p-3.5 align-top max-w-[220px]">
                        <span className="text-xs text-muted-foreground block">
                          {ctl.linkedPolicyOrRequirement.regulatoryRequirement || "إطار COSO للرقابة الداخلية"}
                        </span>
                      </td>

                      <td className="p-3.5 align-top text-center">
                        <Badge
                          variant="outline"
                          className={`text-3xs font-bold ${
                            ctl.operatingTesting.status === "Tested - Effective"
                              ? "border-success/30 text-success bg-success/5"
                              : "border-warning/30 text-warning bg-warning/5"
                          }`}
                        >
                          {ctl.operatingTesting.status === "Tested - Effective" ? "ممتثل بالكامل" : "امتثال جزئي"}
                        </Badge>
                      </td>

                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>

        </TabsContent>

      </Tabs>

      {/* ========================================================================= */}
      {/* 3. DIALOG: ADD STEP MODAL */}
      {/* ========================================================================= */}
      <Dialog open={isAddStepModalOpen} onOpenChange={setIsAddStepModalOpen}>
        <DialogContent className="max-w-2xl text-right p-6 rounded-2xl bg-card border-border">
          <DialogHeader className="space-y-1 border-b border-border pb-3 text-right">
            <DialogTitle className="text-base font-black text-foreground">
              توثيق وإدراج خطوة عمل جديدة في العملية
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              تسجيل تفاصيل الخطوة الإجرائية والأنظمة والمدخلات والمخرجات ونقاط الرقابة
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddStepSubmit} className="space-y-3 py-2 text-xs">
            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">عنوان الخطوة:</label>
              <Input
                value={newStepTitle}
                onChange={(e) => setNewStepTitle(e.target.value)}
                placeholder="مثال: التدقيق والمطابقة الثلاثية لفواتير الموردين..."
                className="text-xs h-9"
                required
              />
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">الوصف الإجرائي والسردي للخطوة:</label>
              <Textarea
                rows={2}
                value={newStepDesc}
                onChange={(e) => setNewStepDesc(e.target.value)}
                placeholder="شرح ما يتم في هذه الخطوة من بداية استلام المعاملة وحتى ترحيلها..."
                className="text-xs"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">المسؤول عن التنفيذ (Role):</label>
                <Input
                  value={newStepRole}
                  onChange={(e) => setNewStepRole(e.target.value)}
                  placeholder="مثال: محاسب المدفوعات..."
                  className="text-xs h-9"
                  required
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الإدارة المعنية:</label>
                <Input
                  value={newStepDept}
                  onChange={(e) => setNewStepDept(e.target.value)}
                  className="text-xs h-9"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">المدخلات (مفصولة بفاصلة):</label>
                <Input
                  value={newStepInputs}
                  onChange={(e) => setNewStepInputs(e.target.value)}
                  placeholder="فاتورة المورد، أمر الشراء، مذكرة الاستلام"
                  className="text-xs h-9"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">المخرجات (مفصولة بفاصلة):</label>
                <Input
                  value={newStepOutputs}
                  onChange={(e) => setNewStepOutputs(e.target.value)}
                  placeholder="سند الاستحقاق، قيد اليومية، إشعار التسوية"
                  className="text-xs h-9"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">النظام المستخدم:</label>
                <Input
                  value={newStepSystem}
                  onChange={(e) => setNewStepSystem(e.target.value)}
                  placeholder="Oracle Cloud ERP / SAP / Core System"
                  className="text-xs h-9"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">نوع نقطة الرقابة:</label>
                <select
                  value={newStepControlPointType}
                  onChange={(e) => setNewStepControlPointType(e.target.value as ProcessStepItem["controlPointType"])}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="Approval Sign-off">بوابة اعتماد وتوقيع (Approval)</option>
                  <option value="Three-Way Match">مطابقة ثلاثية (3-Way Match)</option>
                  <option value="System Validation">فحص آلي وحظر بالنظام (System Validation)</option>
                  <option value="Physical Inspection">فحص ومعاينة مادية (Physical)</option>
                  <option value="Reconciliation">تسوية ومطابقة حسابات (Reconciliation)</option>
                  <option value="Segregation Check">فحص فصل المهام (SoD Check)</option>
                </select>
              </div>
            </div>

            <DialogFooter className="border-t border-border pt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsAddStepModalOpen(false)}
                className="text-xs"
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                size="sm"
                className="text-xs font-bold bg-primary text-primary-foreground"
              >
                حفظ وإدراج الخطوة في العملية
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* ========================================================================= */}
      {/* 4. DIALOG: ADD DEFICIENCY MODAL */}
      {/* ========================================================================= */}
      <Dialog open={isAddDeficiencyModalOpen} onOpenChange={setIsAddDeficiencyModalOpen}>
        <DialogContent className="max-w-2xl text-right p-6 rounded-2xl bg-card border-border">
          <DialogHeader className="space-y-1 border-b border-border pb-3 text-right">
            <DialogTitle className="text-base font-black text-foreground">
              تسجيل فجوة أو قصور رقابي (Control Deficiency)
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              توثيق القصور في التصميم أو التطبيق أو الفاعلية التشغيلية وربطه بالضابط المسؤول
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddDeficiencySubmit} className="space-y-3 py-2 text-xs">
            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">عنوان الفجوة الرقابية:</label>
              <Input
                value={newDefTitle}
                onChange={(e) => setNewDefTitle(e.target.value)}
                placeholder="مثال: غياب سجل توثيق استلام عروض الأسعار للشراء المباشر..."
                className="text-xs h-9"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">نوع الفجوة:</label>
                <select
                  value={newDefType}
                  onChange={(e) => setNewDefType(e.target.value as ControlDeficiencyItem["type"])}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="Operating Deficiency">ضعف تشغيلي (Operating Deficiency)</option>
                  <option value="Design Deficiency">عيب في التصميم (Design Deficiency)</option>
                  <option value="Implementation Gap">فجوة في التطبيق الميداني (Implementation Gap)</option>
                </select>
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">درجة الخطورة:</label>
                <select
                  value={newDefSeverity}
                  onChange={(e) => setNewDefSeverity(e.target.value as ControlDeficiencyItem["severity"])}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="Material Weakness">ضعف جوهري (Material Weakness)</option>
                  <option value="Significant Deficiency">قصور رقابي معتبر (Significant Deficiency)</option>
                  <option value="Control Deficiency">قصور رقابي تشغيلي (Control Deficiency)</option>
                  <option value="Observation">ملاحظة إرشادية (Observation)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">الوصف التفصيلي للقصور:</label>
              <Textarea
                rows={2}
                value={newDefDesc}
                onChange={(e) => setNewDefDesc(e.target.value)}
                placeholder="بيان تفاصيل المشكلة وما تم رصده في الميدان..."
                className="text-xs"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">السبب الجذري (Root Cause):</label>
                <Input
                  value={newDefRootCause}
                  onChange={(e) => setNewDefRootCause(e.target.value)}
                  placeholder="عدم شمول السياسة، ضعف النظام، غياب التدريب..."
                  className="text-xs h-9"
                  required
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الأثر المحتمل (Potential Impact):</label>
                <Input
                  value={newDefImpact}
                  onChange={(e) => setNewDefImpact(e.target.value)}
                  placeholder="خسارة مالية، غرامات، تعطل تشغيلي..."
                  className="text-xs h-9"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">الإجراء التصحيحي الموصى به:</label>
              <Textarea
                rows={2}
                value={newDefAction}
                onChange={(e) => setNewDefAction(e.target.value)}
                placeholder="التوصية الرقابية لعلاج السبب الجذري..."
                className="text-xs"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">المسؤول عن التنفيذ:</label>
                <Input
                  value={newDefOwner}
                  onChange={(e) => setNewDefOwner(e.target.value)}
                  placeholder="اسم أو وظيفة المسؤول التنفيذي..."
                  className="text-xs h-9"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">تاريخ المعالجة المستهدف:</label>
                <Input
                  type="date"
                  value={newDefTargetDate}
                  onChange={(e) => setNewDefTargetDate(e.target.value)}
                  className="text-xs h-9 font-mono"
                />
              </div>
            </div>

            <DialogFooter className="border-t border-border pt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsAddDeficiencyModalOpen(false)}
                className="text-xs"
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                size="sm"
                className="text-xs font-bold bg-destructive text-destructive-foreground"
              >
                حفظ وإدراج الفجوة في السجل
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* ========================================================================= */}
      {/* 5. DIALOG: CONTROL DETAILS MODAL */}
      {/* ========================================================================= */}
      <Dialog open={!!selectedControl} onOpenChange={(open) => !open && setSelectedControl(null)}>
        {selectedControl && (
          <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto text-right p-6 rounded-2xl bg-card border-border">
            <DialogHeader className="border-b border-border pb-3 text-right">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                  {selectedControl.controlCode}
                </span>
                <Badge variant="outline" className="text-xs font-bold">
                  {selectedControl.natureAr} • {selectedControl.automationTypeAr}
                </Badge>
              </div>
              <DialogTitle className="text-lg font-black text-foreground mt-2">
                {selectedControl.title}
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                المسؤول: {selectedControl.controlOwner} • التكرار: {selectedControl.frequencyAr}
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-3 text-xs">
              
              <div className="space-y-1">
                <strong className="text-foreground block">الوصف الإجرائي الكامل للضابط:</strong>
                <p className="text-muted-foreground leading-relaxed p-3 rounded-xl border border-border bg-muted/20">
                  {selectedControl.description}
                </p>
              </div>

              <div className="p-3.5 rounded-xl border border-primary/20 bg-primary/5 space-y-1">
                <strong className="text-primary block font-bold">المرجع النظامي والسياسة المرتبطة:</strong>
                <div className="space-y-0.5 text-foreground/90 font-medium">
                  <div>📜 {selectedControl.linkedPolicyOrRequirement.policyName}</div>
                  <div>📌 {selectedControl.linkedPolicyOrRequirement.articleOrClause}</div>
                  <div className="font-mono text-2xs text-primary">Ref Code: {selectedControl.linkedPolicyOrRequirement.referenceCode}</div>
                </div>
              </div>

              {/* Status summary */}
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="p-3 rounded-xl border border-border bg-muted/10">
                  <span className="text-3xs text-muted-foreground block">تقييم التصميم</span>
                  <Badge variant="outline" className="text-2xs font-bold mt-1">
                    {selectedControl.designEvaluation.ratingAr}
                  </Badge>
                </div>
                <div className="p-3 rounded-xl border border-border bg-muted/10">
                  <span className="text-3xs text-muted-foreground block">الجولة الاستطلاعية</span>
                  <Badge variant="outline" className="text-2xs font-bold mt-1">
                    {selectedControl.implementationWalkthrough.statusAr}
                  </Badge>
                </div>
                <div className="p-3 rounded-xl border border-border bg-muted/10">
                  <span className="text-3xs text-muted-foreground block">الفاعلية التشغيلية</span>
                  <Badge variant="outline" className="text-2xs font-bold mt-1">
                    {selectedControl.operatingTesting.statusAr}
                  </Badge>
                </div>
              </div>

            </div>

            <DialogFooter className="border-t border-border pt-3">
              <Button
                onClick={() => setSelectedControl(null)}
                className="text-xs font-bold"
              >
                إغلاق
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>

    </div>
  );
}

// Icon helper
function FootprintsIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.67-2 8.5V16a2 2 0 0 1-2 2 2 2 0 0 1-2-2Z"/>
      <path d="M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.67 2 8.5V20a2 2 0 0 0 2 2 2 2 0 0 0 2-2Z"/>
    </svg>
  );
}
