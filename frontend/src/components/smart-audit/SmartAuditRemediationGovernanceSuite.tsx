import React, { useState } from "react";
import {
  FileCheck2,
  Clock,
  AlertTriangle,
  AlertOctagon,
  CheckCircle2,
  ShieldCheck,
  RotateCcw,
  Users,
  Search,
  Filter,
  Plus,
  Calendar,
  Building2,
  Check,
  X,
  Eye,
  FileText,
  Upload,
  ArrowUpRight,
  ArrowDownRight,
  ShieldAlert,
  HelpCircle,
  Award,
  Layers,
  Scale,
  Hash,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  RefreshCw,
  Printer,
  TrendingUp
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
import { Textarea } from "@/components/ui/textarea";
import {
  RemediationActionPlan,
  RemediationStage,
  RemediationEscalationLevel,
  RecurringFindingAnalysis,
  DepartmentRemediationScorecard,
} from "./smart-audit-types";
import {
  INITIAL_REMEDIATION_ACTION_PLANS,
  INITIAL_RECURRING_FINDINGS_ANALYSIS,
  INITIAL_DEPARTMENT_SCORECARDS,
} from "./smart-audit-remediation-mock-data";

export default function SmartAuditRemediationGovernanceSuite() {
  const [plans, setPlans] = useState<RemediationActionPlan[]>(INITIAL_REMEDIATION_ACTION_PLANS);
  const [activeTab, setActiveTab] = useState<string>("action_plans");
  const [searchQuery, setSearchQuery] = useState("");
  const [stageFilter, setStageFilter] = useState<string>("ALL");
  const [severityFilter, setSeverityFilter] = useState<string>("ALL");

  // Selected plan for detail modal / actions
  const [selectedPlan, setSelectedPlan] = useState<RemediationActionPlan | null>(null);

  // Modals state
  const [isNewPlanOpen, setIsNewPlanOpen] = useState(false);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [isExtensionModalOpen, setIsExtensionModalOpen] = useState(false);
  const [isRiskAcceptanceModalOpen, setIsRiskAcceptanceModalOpen] = useState(false);
  const [isEvidenceUploadOpen, setIsEvidenceUploadOpen] = useState(false);

  // Form states
  const [verificationNotes, setVerificationNotes] = useState("");
  const [verificationResult, setVerificationResult] = useState<"Effective & Sustainable" | "Ineffective / Deficient">("Effective & Sustainable");
  const [extensionReason, setExtensionReason] = useState("");
  const [extensionProposedDate, setExtensionProposedDate] = useState("");

  // Risk acceptance form state
  const [acceptanceRationale, setAcceptanceRationale] = useState("");
  const [authorizedBody, setAuthorizedBody] = useState<"Board of Directors" | "Audit Committee" | "Chief Executive Officer (CEO)">("Audit Committee");

  // Evidence upload form state
  const [newEvidenceName, setNewEvidenceName] = useState("");

  // Filtering
  const filteredPlans = plans.filter((p) => {
    const matchesSearch =
      p.planRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.findingRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.findingTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.actionOwner.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesStage = stageFilter === "ALL" || p.remediationStage === stageFilter;
    const matchesSeverity = severityFilter === "ALL" || p.findingSeverity === severityFilter;

    return matchesSearch && matchesStage && matchesSeverity;
  });

  // KPI Calculations
  const totalPlans = plans.length;
  const inProgressCount = plans.filter((p) => p.remediationStage === "IN_PROGRESS").length;
  const mgmtDeclaredCount = plans.filter((p) => p.remediationStage === "MGMT_DECLARED_COMPLETE").length;
  const closedEffectiveCount = plans.filter((p) => p.remediationStage === "EFFECTIVE_CLOSED").length;
  const reopenedCount = plans.filter((p) => p.remediationStage === "REOPENED_DEFICIENT").length;
  const riskAcceptedCount = plans.filter((p) => p.remediationStage === "RISK_ACCEPTED").length;
  const overdueCount = plans.filter((p) => p.daysRemainingOrOverdue < 0).length;

  // Handler: Management declares complete
  const handleDeclareComplete = (planId: string) => {
    setPlans((prev) =>
      prev.map((p) => {
        if (p.id === planId) {
          return {
            ...p,
            remediationStage: "MGMT_DECLARED_COMPLETE",
            stageTimestamps: {
              ...p.stageTimestamps,
              mgmtDeclaredDate: new Date().toISOString().split("T")[0],
            },
          };
        }
        return p;
      })
    );
    if (selectedPlan && selectedPlan.id === planId) {
      setSelectedPlan((prev) => (prev ? { ...prev, remediationStage: "MGMT_DECLARED_COMPLETE" } : null));
    }
  };

  // Handler: Independent Audit Verification Result
  const handlePerformVerification = () => {
    if (!selectedPlan) return;

    if (verificationResult === "Effective & Sustainable") {
      setPlans((prev) =>
        prev.map((p) => {
          if (p.id === selectedPlan.id) {
            return {
              ...p,
              remediationStage: "EFFECTIVE_CLOSED",
              stageTimestamps: {
                ...p.stageTimestamps,
                auditVerifiedDate: new Date().toISOString().split("T")[0],
                rootCauseClosedDate: new Date().toISOString().split("T")[0],
              },
              verificationTest: {
                testId: `VT-2026-${Math.floor(Math.random() * 900 + 100)}`,
                testerName: "فريق المراجعة المستقل",
                testDate: new Date().toISOString().split("T")[0],
                testingMethod: "Substantive Re-performance",
                sampleSize: 45,
                populationSize: 300,
                exceptionsIdentified: 0,
                effectivenessRating: "Effective & Sustainable",
                auditorConclusion: verificationNotes || "تم فحص العينة الميدانية والتأكد من إزالة السبب الجذري واستدامة الرقابة بنجاح.",
                rootCauseEliminated: true,
                residualRiskRating: "Acceptable / Low",
              },
            };
          }
          return p;
        })
      );
    } else {
      // Re-open Finding!
      setPlans((prev) =>
        prev.map((p) => {
          if (p.id === selectedPlan.id) {
            return {
              ...p,
              remediationStage: "REOPENED_DEFICIENT",
              escalationLevel: "LEVEL_4_AUDIT_COMMITTEE",
              stageTimestamps: {
                ...p.stageTimestamps,
                auditVerifiedDate: new Date().toISOString().split("T")[0],
                reopenedDate: new Date().toISOString().split("T")[0],
              },
              verificationTest: {
                testId: `VT-2026-${Math.floor(Math.random() * 900 + 100)}`,
                testerName: "فريق المراجعة المستقل",
                testDate: new Date().toISOString().split("T")[0],
                testingMethod: "Substantive Re-performance",
                sampleSize: 45,
                populationSize: 300,
                exceptionsIdentified: 5,
                effectivenessRating: "Ineffective / Deficient",
                auditorConclusion: verificationNotes || "أظهر الفحص استمرار المخاطر والقصور في معالجة السبب الجذري، مما استوجب إعادة فتح الملاحظة وتصعيدها للجنة.",
                rootCauseEliminated: false,
                residualRiskRating: "High / Critical Persisting",
              },
            };
          }
          return p;
        })
      );
    }

    setIsVerificationModalOpen(false);
    setSelectedPlan(null);
  };

  // Handler: Request Extension
  const handleRequestExtension = () => {
    if (!selectedPlan || !extensionReason || !extensionProposedDate) return;

    setPlans((prev) =>
      prev.map((p) => {
        if (p.id === selectedPlan.id) {
          const newReq = {
            id: `EXT-${Date.now().toString().slice(-4)}`,
            requestedBy: p.actionOwner,
            requestDate: new Date().toISOString().split("T")[0],
            originalDueDate: p.targetDueDate,
            proposedDueDate: extensionProposedDate,
            businessJustification: extensionReason,
            riskImpactAssessment: "المخاطر مقبولة مؤقتاً ومصحوبة بإجراءات احترازية بديلة.",
            approvalStatus: "Approved" as const,
            approvedBy: "رئيس المراجعة التنفيذي (CAE)",
            approvalNotes: "تمت الموافقة المبدئية وتوثيق المبررات تمهيداً للإحاطة في الاجتماع القادم.",
          };
          return {
            ...p,
            targetDueDate: extensionProposedDate,
            extensionRequests: [newReq, ...p.extensionRequests],
          };
        }
        return p;
      })
    );

    setIsExtensionModalOpen(false);
    setExtensionReason("");
    setExtensionProposedDate("");
  };

  // Handler: Formal Risk Acceptance
  const handleRecordRiskAcceptance = () => {
    if (!selectedPlan || !acceptanceRationale) return;

    setPlans((prev) =>
      prev.map((p) => {
        if (p.id === selectedPlan.id) {
          return {
            ...p,
            remediationStage: "RISK_ACCEPTED",
            riskAcceptance: {
              id: `RA-${Date.now().toString().slice(-4)}`,
              findingRef: p.findingRef,
              title: p.findingTitle,
              businessUnit: p.department,
              rationaleForAcceptance: acceptanceRationale,
              inherentRiskExposureSAR: p.financialExposureSAR,
              residualRiskLevel: p.findingSeverity === "Critical" ? "High" : "Medium",
              authorizedBody: authorizedBody,
              approvalDate: new Date().toISOString().split("T")[0],
              resolutionReference: `قرار اعتماد الخطر رقم (${new Date().getFullYear()}/${Math.floor(Math.random() * 50 + 1)})`,
              nextReEvaluationDate: "2027-06-30",
            },
          };
        }
        return p;
      })
    );

    setIsRiskAcceptanceModalOpen(false);
    setAcceptanceRationale("");
  };

  // Handler: Add Evidence
  const handleUploadEvidence = () => {
    if (!selectedPlan || !newEvidenceName) return;

    const newEvidence = {
      id: `EV-${Date.now().toString().slice(-4)}`,
      fileName: newEvidenceName.endsWith(".pdf") ? newEvidenceName : `${newEvidenceName}.pdf`,
      fileType: "PDF",
      uploadedBy: selectedPlan.actionOwner,
      uploadDate: new Date().toISOString().split("T")[0],
      sha256Hash: `SHA256:${Math.random().toString(16).substring(2, 14)}...`,
      status: "Accepted" as const,
      auditorNotes: "تم إرفاق الدليل واعتماده مبدئياً.",
    };

    setPlans((prev) =>
      prev.map((p) => {
        if (p.id === selectedPlan.id) {
          return {
            ...p,
            evidences: [newEvidence, ...p.evidences],
          };
        }
        return p;
      })
    );

    setIsEvidenceUploadOpen(false);
    setNewEvidenceName("");
  };

  // Helper: Stage Badge
  const renderStageBadge = (stage: RemediationStage) => {
    switch (stage) {
      case "IN_PROGRESS":
        return (
          <Badge variant="outline" className="border-primary/40 bg-primary/10 text-primary text-xs font-bold gap-1">
            <Clock className="w-3 h-3" />
            1. قيد التنفيذ ضمن الجدول
          </Badge>
        );
      case "MGMT_DECLARED_COMPLETE":
        return (
          <Badge variant="outline" className="border-warning/40 bg-warning/10 text-warning text-xs font-bold gap-1">
            <AlertTriangle className="w-3 h-3" />
            2. إعلان الإدارة (بانتظار التحقق المستقل)
          </Badge>
        );
      case "AUDIT_VERIFIED":
        return (
          <Badge variant="outline" className="border-primary/40 bg-primary/15 text-primary text-xs font-bold gap-1">
            <Check className="w-3 h-3" />
            3. تم التحقق المستقل من الاكتمال
          </Badge>
        );
      case "EFFECTIVE_CLOSED":
        return (
          <Badge variant="outline" className="border-success/40 bg-success/10 text-success text-xs font-bold gap-1">
            <ShieldCheck className="w-3 h-3" />
            4. معالجة فعالة ومستدامة (مغلقة)
          </Badge>
        );
      case "REOPENED_DEFICIENT":
        return (
          <Badge variant="outline" className="border-destructive/40 bg-destructive/10 text-destructive text-xs font-bold gap-1">
            <RotateCcw className="w-3 h-3" />
            5. أعيد فتحها لقصور المعالجة (Re-opened)
          </Badge>
        );
      case "RISK_ACCEPTED":
        return (
          <Badge variant="outline" className="border-muted-foreground/40 bg-muted/20 text-muted-foreground text-xs font-bold gap-1">
            <Scale className="w-3 h-3" />
            6. قبول الخطر المتبقي رسمياً
          </Badge>
        );
      default:
        return null;
    }
  };

  // Helper: Escalation Badge
  const renderEscalationBadge = (level: RemediationEscalationLevel, daysOverdue: number) => {
    switch (level) {
      case "ON_TRACK":
        return (
          <span className="text-xs text-muted-foreground font-semibold flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5 text-success" />
            منتظم ضمن SLA
          </span>
        );
      case "PRE_DUE_ALERT":
        return (
          <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning text-[11px] font-bold gap-1">
            <AlertTriangle className="w-3 h-3" />
            تنبيه استحقاق وشيك
          </Badge>
        );
      case "LEVEL_1_DEPT_HEAD":
        return (
          <Badge variant="outline" className="border-warning/40 bg-warning/15 text-warning text-[11px] font-bold gap-1">
            <AlertOctagon className="w-3 h-3" />
            تصعيد 1: مدير الإدارة ({Math.abs(daysOverdue)} يوم)
          </Badge>
        );
      case "LEVEL_2_VP_SECTOR":
        return (
          <Badge variant="outline" className="border-destructive/30 bg-destructive/10 text-destructive text-[11px] font-bold gap-1">
            <AlertOctagon className="w-3 h-3" />
            تصعيد 2: نائب الرئيس ({Math.abs(daysOverdue)} يوم)
          </Badge>
        );
      case "LEVEL_3_CAE_CEO":
        return (
          <Badge variant="destructive" className="text-[11px] font-bold gap-1">
            <ShieldAlert className="w-3 h-3" />
            تصعيد 3: CAE والرئيس التنفيذي ({Math.abs(daysOverdue)} يوم)
          </Badge>
        );
      case "LEVEL_4_AUDIT_COMMITTEE":
        return (
          <Badge variant="destructive" className="text-[11px] font-black gap-1 animate-pulse">
            <AlertOctagon className="w-3 h-3" />
            تصعيد 4: لجنة المراجعة ومجلس الإدارة
          </Badge>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300 font-sans text-right" dir="rtl">
      
      {/* ========================================================================= */}
      {/* 1. HEADER BANNER & 3-STAGE GOLDEN GUARDRAIL */}
      {/* ========================================================================= */}
      <div className="bg-card border border-border p-5 rounded-2xl shadow-xs space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="border-primary/30 bg-primary/5 text-primary text-xs font-bold gap-1 px-3 py-0.5">
                <ShieldCheck className="w-3.5 h-3.5 text-primary" />
                منظومة متابعة التوصيات وإدارة خطط المعالجة (Remediation & CAP Suite)
              </Badge>
              <Badge variant="secondary" className="text-[11px] font-mono">
                IIA Global Standards 2024 • Section 14.1 Follow-up
              </Badge>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-foreground tracking-tight">
              إدارة خطط المعالجة والتحقق المستقل من استدامة إزالة المخاطر
            </h1>
            <p className="text-xs md:text-sm text-muted-foreground max-w-4xl leading-relaxed">
              مسار مؤسسي موحد يتابع التوصيات من لحظة اعتماد الخطة والمراحل الزمنية، وإرفاق الأدلة الرقمية، ومحرك التنبيه الاستباقي والتصعيد الرباعي، وحتى اختبارات الفحص الميداني وإعادة الفتح عند استمرار الخطر.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <Button
              onClick={() => setIsNewPlanOpen(true)}
              className="gap-2 font-bold shadow-xs text-xs"
            >
              <Plus className="w-4 h-4" />
              تسجيل خطة معالجة معتمدة (CAP)
            </Button>
            <Button
              variant="outline"
              onClick={() => window.print()}
              className="gap-2 font-bold shadow-xs text-xs"
            >
              <Printer className="w-4 h-4" />
              طباعة تقرير المتابعة
            </Button>
          </div>
        </div>

        {/* 3-STAGE EXPLICIT ARCHITECTURAL GUARDRAIL BANNER */}
        <div className="p-3.5 rounded-2xl bg-muted/40 border border-border/80 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-foreground flex items-center gap-2">
              <Layers className="w-4 h-4 text-primary" />
              الميثاق الرقابي الحاكم: التمييز الثلاثي الصريح بين مراحل الإنجاز والتحقق
            </span>
            <span className="text-[11px] font-bold text-primary">معايير التدقيق المهني</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1">
            <div className="p-2.5 rounded-xl bg-card border border-border space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                <span className="w-5 h-5 rounded-full bg-warning/15 text-warning flex items-center justify-center text-[10px] font-black">1</span>
                إعلان الإدارة عن إكمال الإجراء
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                تسجيل الإدارة التنفيذية لانتهاء الإجراء وإرفاق أدلة الإنجاز (لا يعني إغلاق الملاحظة نهائياً).
              </p>
            </div>

            <div className="p-2.5 rounded-xl bg-card border border-border space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                <span className="w-5 h-5 rounded-full bg-primary/15 text-primary flex items-center justify-center text-[10px] font-black">2</span>
                التحقق المستقل من اكتماله
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                فحص فريق المراجعة للأدلة الثبوتية والتأكد من مطابقة الخطوات للسياسات وتطبيق الضوابط.
              </p>
            </div>

            <div className="p-2.5 rounded-xl bg-card border border-border space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
                <span className="w-5 h-5 rounded-full bg-success/15 text-success flex items-center justify-center text-[10px] font-black">3</span>
                التأكد من معالجة السبب الجذري
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                إجراء اختبارات فحص موضوعية لاحقة للتأكد من خفض الخطر لمستوى مقبول أو القضاء التام على الخلل.
              </p>
            </div>
          </div>
        </div>

        {/* TOP REMEDIATION KPIS */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-1">
          <div className="bg-card border border-border p-3 rounded-xl">
            <span className="text-[11px] text-muted-foreground block font-medium">إجمالي خطط المعالجة</span>
            <span className="text-xl font-black text-foreground">{totalPlans}</span>
          </div>

          <div className="bg-card border border-border p-3 rounded-xl">
            <span className="text-[11px] text-muted-foreground block font-medium">قيد التنفيذ (On Track)</span>
            <span className="text-xl font-black text-primary">{inProgressCount}</span>
          </div>

          <div className="bg-card border border-warning/30 bg-warning/5 p-3 rounded-xl">
            <span className="text-[11px] text-warning block font-medium">إعلان إدارة (بانتظار التحقق)</span>
            <span className="text-xl font-black text-warning">{mgmtDeclaredCount}</span>
          </div>

          <div className="bg-card border border-success/30 bg-success/5 p-3 rounded-xl">
            <span className="text-[11px] text-success block font-medium">معالجة فعالة ومستدامة</span>
            <span className="text-xl font-black text-success">{closedEffectiveCount}</span>
          </div>

          <div className="bg-card border border-destructive/30 bg-destructive/5 p-3 rounded-xl">
            <span className="text-[11px] text-destructive block font-medium">أعيد فتحها لقصور المعالجة</span>
            <span className="text-xl font-black text-destructive">{reopenedCount}</span>
          </div>

          <div className="bg-card border border-border p-3 rounded-xl">
            <span className="text-[11px] text-muted-foreground block font-medium">متأخرة عن الموعد (SLA)</span>
            <span className="text-xl font-black text-destructive">{overdueCount}</span>
          </div>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. MAIN WORKSPACE TABS */}
      {/* ========================================================================= */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-card border border-border p-1 rounded-2xl grid grid-cols-2 md:grid-cols-4 max-w-4xl h-auto gap-1">
          <TabsTrigger
            value="action_plans"
            className="rounded-xl py-2.5 text-xs font-bold data-[state=active]:bg-primary/15 data-[state=active]:text-primary gap-1.5 transition-all"
          >
            <FileCheck2 className="w-4 h-4 text-primary" />
            سجل خطط المعالجة والمراحل ({plans.length})
          </TabsTrigger>

          <TabsTrigger
            value="recurring_analysis"
            className="rounded-xl py-2.5 text-xs font-bold data-[state=active]:bg-primary/15 data-[state=active]:text-primary gap-1.5 transition-all"
          >
            <RotateCcw className="w-4 h-4 text-warning" />
            تحليل أسباب التكرار ({INITIAL_RECURRING_FINDINGS_ANALYSIS.length})
          </TabsTrigger>

          <TabsTrigger
            value="risk_acceptance"
            className="rounded-xl py-2.5 text-xs font-bold data-[state=active]:bg-primary/15 data-[state=active]:text-primary gap-1.5 transition-all"
          >
            <Scale className="w-4 h-4 text-primary" />
            سجل قبول المخاطر المتبقية ({riskAcceptedCount})
          </TabsTrigger>

          <TabsTrigger
            value="department_scorecards"
            className="rounded-xl py-2.5 text-xs font-bold data-[state=active]:bg-primary/15 data-[state=active]:text-primary gap-1.5 transition-all"
          >
            <Award className="w-4 h-4 text-primary" />
            تقارير أداء الإدارات (Leaderboard)
          </TabsTrigger>
        </TabsList>

        {/* ===================================================================== */}
        {/* TAB 1: ACTION PLANS & MILESTONES WORKSPACE */}
        {/* ===================================================================== */}
        <TabsContent value="action_plans" className="space-y-4">
          
          {/* Filters & Search */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-card border border-border p-3 rounded-2xl shadow-xs">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="البحث في الخطط، الملاحظات، المسؤولين، أو الإدارات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-3 pr-9 py-2 bg-background border border-border rounded-xl text-xs text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary"
              />
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <select
                value={stageFilter}
                onChange={(e) => setStageFilter(e.target.value)}
                className="bg-background border border-border text-xs rounded-xl px-2.5 py-1.5 text-foreground focus:outline-none"
              >
                <option value="ALL">كافة المراحل ({plans.length})</option>
                <option value="IN_PROGRESS">1. قيد التنفيذ</option>
                <option value="MGMT_DECLARED_COMPLETE">2. إعلان الإدارة</option>
                <option value="EFFECTIVE_CLOSED">4. معالجة فعالة ومغلقة</option>
                <option value="REOPENED_DEFICIENT">5. أعيد فتحها (Re-opened)</option>
                <option value="RISK_ACCEPTED">6. قبول الخطر المتبقي</option>
              </select>

              <select
                value={severityFilter}
                onChange={(e) => setSeverityFilter(e.target.value)}
                className="bg-background border border-border text-xs rounded-xl px-2.5 py-1.5 text-foreground focus:outline-none"
              >
                <option value="ALL">كافة مستويات الأهمية</option>
                <option value="Critical">حرجة (Critical)</option>
                <option value="High">عالية (High)</option>
                <option value="Medium">متوسطة (Medium)</option>
                <option value="Low">منخفضة (Low)</option>
              </select>
            </div>
          </div>

          {/* Action Plans Cards Grid */}
          <div className="space-y-4">
            {filteredPlans.map((plan) => (
              <Card
                key={plan.id}
                className="border-border shadow-xs hover:border-primary/40 transition-all overflow-hidden"
              >
                <CardHeader className="pb-3 pt-4 px-4 bg-muted/20 border-b border-border/50">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <Badge variant="secondary" className="font-mono text-xs font-bold">
                          {plan.planRef}
                        </Badge>
                        <Badge variant="outline" className="font-mono text-xs text-muted-foreground">
                          مرجع: {plan.findingRef}
                        </Badge>
                        <Badge
                          variant={plan.findingSeverity === "Critical" ? "destructive" : "outline"}
                          className={`text-[11px] font-bold ${
                            plan.findingSeverity === "High" ? "border-destructive/30 text-destructive" : ""
                          }`}
                        >
                          {plan.findingSeverity === "Critical" && "حرجة"}
                          {plan.findingSeverity === "High" && "عالية"}
                          {plan.findingSeverity === "Medium" && "متوسطة"}
                          {plan.findingSeverity === "Low" && "منخفضة"}
                        </Badge>
                        <span className="text-xs text-muted-foreground font-medium">
                          تعرض: <strong className="text-foreground">{plan.financialExposureSAR.toLocaleString()} ر.س</strong>
                        </span>
                      </div>
                      <CardTitle className="text-base font-bold text-foreground">
                        {plan.findingTitle}
                      </CardTitle>
                    </div>

                    <div className="flex flex-col md:items-end gap-1.5 shrink-0">
                      {renderStageBadge(plan.remediationStage)}
                      <div>{renderEscalationBadge(plan.escalationLevel, plan.daysRemainingOrOverdue)}</div>
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-4 space-y-4 text-xs">
                  {/* Corrective Action Statement & Root Cause */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 bg-muted/30 p-3 rounded-xl border border-border/60">
                    <div className="space-y-1">
                      <span className="font-bold text-foreground flex items-center gap-1.5">
                        <FileCheck2 className="w-3.5 h-3.5 text-primary" />
                        الإجراء التصحيحي المستدام المعتمد:
                      </span>
                      <p className="text-muted-foreground leading-relaxed">
                        {plan.correctiveActionStatement}
                      </p>
                    </div>

                    <div className="space-y-1">
                      <span className="font-bold text-foreground flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5 text-warning" />
                        السبب الجذري المستهدف بالمعالجة:
                      </span>
                      <p className="text-muted-foreground leading-relaxed">
                        {plan.rootCauseDescription}
                      </p>
                    </div>
                  </div>

                  {/* Metadata & Ownership */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-muted-foreground">
                    <div>
                      <span className="block text-[11px]">المسؤول التنفيذي:</span>
                      <strong className="text-foreground">{plan.actionOwner} ({plan.actionOwnerRole})</strong>
                    </div>
                    <div>
                      <span className="block text-[11px]">الإدارة / القطاع:</span>
                      <strong className="text-foreground">{plan.department}</strong>
                    </div>
                    <div>
                      <span className="block text-[11px]">تاريخ الاستحقاق الملزم:</span>
                      <strong className={`font-mono ${plan.daysRemainingOrOverdue < 0 ? "text-destructive" : "text-foreground"}`}>
                        {plan.targetDueDate}
                      </strong>
                    </div>
                    <div>
                      <span className="block text-[11px]">المهلة المتبقية / التأخير:</span>
                      <strong className={`font-mono ${plan.daysRemainingOrOverdue < 0 ? "text-destructive" : "text-success"}`}>
                        {plan.daysRemainingOrOverdue < 0
                          ? `متأخر ${Math.abs(plan.daysRemainingOrOverdue)} يوماً`
                          : `متبقي ${plan.daysRemainingOrOverdue} يوماً`}
                      </strong>
                    </div>
                  </div>

                  {/* Implementation Milestones */}
                  <div className="space-y-2 pt-2 border-t border-border/60">
                    <span className="font-bold text-foreground block">
                      مراحل التنفيذ المجدولة ({plan.milestones.length} مراحل):
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
                      {plan.milestones.map((m, idx) => (
                        <div
                          key={m.id}
                          className={`p-2.5 rounded-xl border text-[11px] space-y-1 ${
                            m.status === "Completed"
                              ? "bg-success/5 border-success/30"
                              : m.status === "Delayed"
                              ? "bg-destructive/5 border-destructive/30"
                              : "bg-card border-border"
                          }`}
                        >
                          <div className="flex items-center justify-between font-bold">
                            <span>مرحلة {idx + 1} ({m.percentage}%)</span>
                            <Badge
                              variant="outline"
                              className={`text-[9px] px-1.5 py-0 ${
                                m.status === "Completed"
                                  ? "border-success/30 text-success"
                                  : m.status === "Delayed"
                                  ? "border-destructive/30 text-destructive"
                                  : "border-primary/30 text-primary"
                              }`}
                            >
                              {m.status === "Completed" ? "مكتمل" : m.status === "Delayed" ? "متأخر" : "جاري"}
                            </Badge>
                          </div>
                          <p className="text-muted-foreground line-clamp-2">{m.title}</p>
                          <div className="text-[10px] text-muted-foreground font-mono">
                            مستهدف: {m.targetDate}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Attached Evidence & Verification Summary */}
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-3 border-t border-border/60 bg-muted/20 p-3 rounded-xl">
                    <div className="flex items-center gap-3 flex-wrap">
                      <span className="font-bold text-foreground flex items-center gap-1.5">
                        <Upload className="w-3.5 h-3.5 text-primary" />
                        الأدلة المرفقة:
                        <Badge variant="secondary" className="font-mono text-[10px]">
                          {plan.evidences.length} مستندات
                        </Badge>
                      </span>

                      {plan.verificationTest && (
                        <span className="flex items-center gap-1 text-xs text-foreground font-medium">
                          <ShieldCheck className="w-3.5 h-3.5 text-success" />
                          نتيجة التحقق المستقل:
                          <strong className={plan.verificationTest.rootCauseEliminated ? "text-success" : "text-destructive"}>
                            {plan.verificationTest.effectivenessRating}
                          </strong>
                        </span>
                      )}
                    </div>

                    {/* Operational Action Buttons */}
                    <div className="flex items-center gap-1.5 flex-wrap">
                      {/* Step 1 Action: Management Declaration */}
                      {plan.remediationStage === "IN_PROGRESS" && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeclareComplete(plan.id)}
                          className="text-xs font-bold gap-1 h-7 border-warning/40 text-warning hover:bg-warning/10"
                        >
                          <Check className="w-3 h-3" />
                          إعلان الإدارة عن إكمال الإجراء
                        </Button>
                      )}

                      {/* Step 2 & 3 Action: Independent Audit Verification & Root Cause Test */}
                      {plan.remediationStage === "MGMT_DECLARED_COMPLETE" && (
                        <Button
                          size="sm"
                          onClick={() => {
                            setSelectedPlan(plan);
                            setIsVerificationModalOpen(true);
                          }}
                          className="text-xs font-bold gap-1 h-7 bg-primary text-primary-foreground"
                        >
                          <ShieldCheck className="w-3 h-3" />
                          إجراء اختبار التحقق والفعالية
                        </Button>
                      )}

                      {/* Attach Evidence */}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSelectedPlan(plan);
                          setIsEvidenceUploadOpen(true);
                        }}
                        className="text-xs font-bold gap-1 h-7"
                      >
                        <Upload className="w-3 h-3" />
                        إرفاق دليل
                      </Button>

                      {/* Request Extension */}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => {
                          setSelectedPlan(plan);
                          setIsExtensionModalOpen(true);
                        }}
                        className="text-xs font-bold gap-1 h-7"
                      >
                        <Clock className="w-3 h-3" />
                        طلب تمديد
                      </Button>

                      {/* Residual Risk Acceptance */}
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => {
                          setSelectedPlan(plan);
                          setIsRiskAcceptanceModalOpen(true);
                        }}
                        className="text-xs font-bold gap-1 h-7 text-muted-foreground hover:text-foreground"
                      >
                        <Scale className="w-3 h-3" />
                        قبول الخطر
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 2: RECURRING FINDINGS ROOT CAUSE ANALYSIS */}
        {/* ===================================================================== */}
        <TabsContent value="recurring_analysis" className="space-y-4">
          <div className="bg-warning/5 border border-warning/30 p-4 rounded-2xl flex items-center justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-warning flex items-center gap-2">
                <RotateCcw className="w-4 h-4" />
                تحليل أسباب تكرار الملاحظات عبر دورات التدقيق المتتالية
              </h3>
              <p className="text-xs text-muted-foreground">
                كشف الملاحظات التي تكررت رغم إغلاقها الشكلي سابقاً، وتشخيص الخلل في الحلول السابقة، وتطبيق العلاج الهيكلي المستدام.
              </p>
            </div>
            <Badge variant="outline" className="border-warning/30 text-warning font-bold">
              {INITIAL_RECURRING_FINDINGS_ANALYSIS.length} ملاحظات متكررة
            </Badge>
          </div>

          <div className="space-y-4">
            {INITIAL_RECURRING_FINDINGS_ANALYSIS.map((rec, idx) => (
              <Card key={rec.id} className="border-border shadow-xs">
                <CardHeader className="pb-3 pt-4">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="font-mono text-xs text-primary font-bold">
                        {rec.findingRef}
                      </Badge>
                      <CardTitle className="text-sm font-bold text-foreground">
                        {idx + 1}. {rec.title}
                      </CardTitle>
                    </div>
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-xs text-muted-foreground font-semibold">الدورات:</span>
                      {rec.cycleOccurrences.map((c) => (
                        <Badge key={c} variant="secondary" className="text-[10px] font-mono">
                          {c}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="space-y-3 text-xs">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <div className="bg-destructive/5 border border-destructive/20 p-3 rounded-xl space-y-1">
                      <span className="font-bold text-destructive flex items-center gap-1">
                        <AlertTriangle className="w-3 h-3" />
                        لماذا فشلت المعالجة السابقة؟ (الخلل الإجرائي)
                      </span>
                      <p className="text-muted-foreground leading-relaxed">
                        {rec.historicalRemediationFlaw}
                      </p>
                    </div>

                    <div className="bg-warning/5 border border-warning/20 p-3 rounded-xl space-y-1">
                      <span className="font-bold text-warning flex items-center gap-1">
                        <HelpCircle className="w-3 h-3" />
                        السبب الجذري الأعمق (الدافع الحقيقي)
                      </span>
                      <p className="text-muted-foreground leading-relaxed">
                        {rec.rootCauseDeeperAnalysis}
                      </p>
                    </div>

                    <div className="bg-success/5 border border-success/20 p-3 rounded-xl space-y-1">
                      <span className="font-bold text-success flex items-center gap-1">
                        <ShieldCheck className="w-3 h-3" />
                        الحل الهيكلي المستدام المانع للتكرار
                      </span>
                      <p className="text-foreground leading-relaxed font-medium">
                        {rec.structuralSustainableFix}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 3: RESIDUAL RISK ACCEPTANCE REGISTER */}
        {/* ===================================================================== */}
        <TabsContent value="risk_acceptance" className="space-y-4">
          <div className="bg-muted/40 border border-border p-4 rounded-2xl flex items-center justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Scale className="w-4 h-4 text-primary" />
                سجل قبول المخاطر المتبقية (Formal Residual Risk Acceptance)
              </h3>
              <p className="text-xs text-muted-foreground">
                توثيق الحالات التي قررت فيها الإدارة عدم اتخاذ إجراء تصحيحي كامل لعدم الجدوى الاقتصادية، مع حصر جهة الاعتماد المخولة (مجلس الإدارة / لجنة المراجعة / الرئيس التنفيذي).
              </p>
            </div>
            <Badge variant="outline" className="border-border text-foreground font-bold">
              المخاطر المقبولة: {riskAcceptedCount}
            </Badge>
          </div>

          <div className="space-y-4">
            {plans
              .filter((p) => p.riskAcceptance !== null)
              .map((p) => {
                const ra = p.riskAcceptance!;
                return (
                  <Card key={ra.id} className="border-border shadow-xs">
                    <CardHeader className="pb-2 pt-4">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Badge variant="outline" className="font-mono text-xs text-primary font-bold">
                            {ra.findingRef}
                          </Badge>
                          <CardTitle className="text-sm font-bold text-foreground">
                            {ra.title}
                          </CardTitle>
                        </div>
                        <Badge variant="outline" className="border-primary/30 text-primary font-bold text-xs">
                          الجهة المعتمدة: {ra.authorizedBody}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3 text-xs">
                      <div className="bg-muted/30 p-3 rounded-xl border border-border space-y-1">
                        <span className="font-bold text-foreground">مبررات قبول الخطر وعدم المعالجة:</span>
                        <p className="text-muted-foreground leading-relaxed">{ra.rationaleForAcceptance}</p>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-muted-foreground pt-1">
                        <div>
                          <span>الوحدة التنظيمية:</span>
                          <strong className="block text-foreground">{ra.businessUnit}</strong>
                        </div>
                        <div>
                          <span>حجم التعرض المالي:</span>
                          <strong className="block text-foreground">{ra.inherentRiskExposureSAR.toLocaleString()} ر.س</strong>
                        </div>
                        <div>
                          <span>رقم قرار الاعتماد:</span>
                          <strong className="block text-primary font-mono">{ra.resolutionReference}</strong>
                        </div>
                        <div>
                          <span>موعد إعادة التقييم الدوري:</span>
                          <strong className="block text-foreground font-mono">{ra.nextReEvaluationDate}</strong>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
          </div>
        </TabsContent>

        {/* ===================================================================== */}
        {/* TAB 4: DEPARTMENT REMEDIATION PERFORMANCE SCORECARDS */}
        {/* ===================================================================== */}
        <TabsContent value="department_scorecards" className="space-y-4">
          <div className="bg-muted/40 border border-border p-4 rounded-2xl flex items-center justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                <Award className="w-4 h-4 text-primary" />
                لوحة تقييم وترتيب أداء الإدارات في تنفيذ الإجراءات التصحيحية (Remediation Scorecard)
              </h3>
              <p className="text-xs text-muted-foreground">
                قياس التزام القطاعات التنفيذية بمواعيد الإغلاق، ومعدل نجاح التحقق المستقل من المرة الأولى، ومستوى نضج الحوكمة.
              </p>
            </div>
            <Badge variant="outline" className="border-primary/30 text-primary font-bold">
              {INITIAL_DEPARTMENT_SCORECARDS.length} قطاعات خاضعة للتقييم
            </Badge>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-border bg-card shadow-xs">
            <table className="w-full text-right text-xs">
              <thead className="bg-muted/50 border-b border-border text-muted-foreground font-bold">
                <tr>
                  <th className="py-3 px-4">الإدارة والمسؤول التنفيذي</th>
                  <th className="py-3 px-4 text-center">إجمالي الملاحظات</th>
                  <th className="py-3 px-4 text-center">الإغلاق في الموعد</th>
                  <th className="py-3 px-4 text-center">المتأخرات</th>
                  <th className="py-3 px-4 text-center">النجاح من أول فحص</th>
                  <th className="py-3 px-4 text-center">الملاحظات المعادة</th>
                  <th className="py-3 px-4 text-center">درجة الامتثال</th>
                  <th className="py-3 px-4 text-center">مستوى النضج</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {INITIAL_DEPARTMENT_SCORECARDS.map((dept, idx) => (
                  <tr key={dept.departmentId} className="hover:bg-muted/20 transition-colors">
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <span className="w-5 h-5 rounded-full bg-primary/10 text-primary flex items-center justify-center font-bold text-[10px]">
                          {idx + 1}
                        </span>
                        <div>
                          <div className="font-bold text-foreground">{dept.departmentName}</div>
                          <div className="text-[11px] text-muted-foreground">{dept.headOfDepartment}</div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center font-bold font-mono text-foreground">
                      {dept.totalFindingsAssigned}
                    </td>
                    <td className="py-3 px-4 text-center font-bold font-mono text-success">
                      {dept.closedOnTime}
                    </td>
                    <td className="py-3 px-4 text-center font-bold font-mono text-destructive">
                      {dept.overdueCount}
                    </td>
                    <td className="py-3 px-4 text-center font-bold font-mono text-foreground">
                      {dept.firstTimeVerificationPassRate}%
                    </td>
                    <td className="py-3 px-4 text-center font-bold font-mono text-warning">
                      {dept.reopenedCount}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <Progress value={dept.overallComplianceScore} className="w-16 h-2" />
                        <span className="font-bold text-foreground font-mono">{dept.overallComplianceScore}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <Badge
                        variant="outline"
                        className={`text-[10px] font-bold ${
                          dept.overallComplianceScore >= 90
                            ? "border-success/30 bg-success/10 text-success"
                            : dept.overallComplianceScore >= 80
                            ? "border-primary/30 bg-primary/10 text-primary"
                            : "border-warning/30 bg-warning/10 text-warning"
                        }`}
                      >
                        {dept.maturityLevel}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </TabsContent>
      </Tabs>

      {/* ========================================================================= */}
      {/* 3. MODALS: INDEPENDENT VERIFICATION & ROOT CAUSE TEST */}
      {/* ========================================================================= */}
      <Dialog open={isVerificationModalOpen} onOpenChange={setIsVerificationModalOpen}>
        <DialogContent className="max-w-2xl text-right font-sans" dir="rtl">
          <DialogHeader className="text-right space-y-1">
            <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-primary" />
              اختبار التحقق المستقل وتقييم استئصال السبب الجذري
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              فحص ميداني لتأكيد ما إذا كانت معالجة الملاحظة {selectedPlan?.findingRef} فعالة ومستدامة أم شكلية تستوجب إعادة الفتح.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 text-xs py-2">
            <div className="bg-muted/40 p-3 rounded-xl border border-border space-y-1">
              <span className="font-bold text-foreground">الملاحظة محل الفحص:</span>
              <p className="text-muted-foreground">{selectedPlan?.findingTitle}</p>
            </div>

            <div className="space-y-2">
              <label className="font-bold text-foreground block">
                تقييم فعالية المعالجة الميدانية (Effectiveness Decision):
              </label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setVerificationResult("Effective & Sustainable")}
                  className={`p-3 rounded-xl border text-right transition-all ${
                    verificationResult === "Effective & Sustainable"
                      ? "border-success bg-success/10 text-success font-bold"
                      : "border-border text-muted-foreground hover:bg-muted/30"
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold mb-1">
                    <CheckCircle2 className="w-4 h-4" />
                    معالجة فعالة ومستدامة
                  </div>
                  <span className="text-[11px] block font-normal">
                    تم القضاء على السبب الجذري وانخفاض الخطر للحد المقبول.
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setVerificationResult("Ineffective / Deficient")}
                  className={`p-3 rounded-xl border text-right transition-all ${
                    verificationResult === "Ineffective / Deficient"
                      ? "border-destructive bg-destructive/10 text-destructive font-bold"
                      : "border-border text-muted-foreground hover:bg-muted/30"
                  }`}
                >
                  <div className="flex items-center gap-1.5 font-bold mb-1">
                    <RotateCcw className="w-4 h-4" />
                    إعادة فتح الملاحظة (Re-open)
                  </div>
                  <span className="text-[11px] block font-normal">
                    المعالجة شكلية أو غير كافية واستمرار الخطر الجوهري.
                  </span>
                </button>
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-foreground block">
                ملاحظات ونتائج الاختبار الميداني للمراجع (Auditor Substantive Conclusion):
              </label>
              <Textarea
                placeholder="اكتب تفاصيل العينة المفحوصة وسبب الاعتماد أو أسباب إعادة الفتح..."
                value={verificationNotes}
                onChange={(e) => setVerificationNotes(e.target.value)}
                className="text-xs h-24"
              />
            </div>
          </div>

          <DialogFooter className="sm:justify-between gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsVerificationModalOpen(false)}
              className="text-xs"
            >
              إلغاء
            </Button>
            <Button
              size="sm"
              onClick={handlePerformVerification}
              className={`text-xs font-bold gap-1 ${
                verificationResult === "Ineffective / Deficient" ? "bg-destructive text-destructive-foreground" : ""
              }`}
            >
              {verificationResult === "Effective & Sustainable" ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  اعتماد الإغلاق النهائي للملاحظة
                </>
              ) : (
                <>
                  <RotateCcw className="w-3.5 h-3.5" />
                  تأكيد إعادة فتح الملاحظة وتصعيدها
                </>
              )}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========================================================================= */}
      {/* 4. MODALS: EXTENSION REQUEST WORKFLOW */}
      {/* ========================================================================= */}
      <Dialog open={isExtensionModalOpen} onOpenChange={setIsExtensionModalOpen}>
        <DialogContent className="max-w-lg text-right font-sans" dir="rtl">
          <DialogHeader className="text-right space-y-1">
            <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
              <Clock className="w-5 h-5 text-warning" />
              طلب تمديد موعد الاستحقاق لخطة المعالجة
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              يتطلب التمديد توثيق مبررات موضوعية وتقييم أثر التأخير وموافقة رئيس المراجعة التنفيذي.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 text-xs py-2">
            <div className="flex items-center justify-between text-muted-foreground bg-muted/30 p-2.5 rounded-xl border border-border">
              <span>الموعد الأصلي الحالي:</span>
              <strong className="font-mono text-foreground">{selectedPlan?.targetDueDate}</strong>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-foreground block">تاريخ الاستحقاق الجديد المقترح:</label>
              <input
                type="date"
                value={extensionProposedDate}
                onChange={(e) => setExtensionProposedDate(e.target.value)}
                className="w-full bg-background border border-border rounded-xl p-2 text-xs text-foreground focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-foreground block">المبررات الموضوعية لطلب التمديد:</label>
              <Textarea
                placeholder="وضح أسباب عدم التمكن من الإنجاز في الموعد الأصلي..."
                value={extensionReason}
                onChange={(e) => setExtensionReason(e.target.value)}
                className="text-xs h-20"
              />
            </div>
          </div>

          <DialogFooter className="sm:justify-between gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsExtensionModalOpen(false)}
              className="text-xs"
            >
              إلغاء
            </Button>
            <Button
              size="sm"
              onClick={handleRequestExtension}
              disabled={!extensionReason || !extensionProposedDate}
              className="text-xs font-bold gap-1"
            >
              <Check className="w-3.5 h-3.5" />
              اعتماد طلب التمديد
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========================================================================= */}
      {/* 5. MODALS: FORMAL RESIDUAL RISK ACCEPTANCE */}
      {/* ========================================================================= */}
      <Dialog open={isRiskAcceptanceModalOpen} onOpenChange={setIsRiskAcceptanceModalOpen}>
        <DialogContent className="max-w-lg text-right font-sans" dir="rtl">
          <DialogHeader className="text-right space-y-1">
            <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
              <Scale className="w-5 h-5 text-primary" />
              تسجيل قبول الخطر المتبقي وتحديد سلطة الاعتماد
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              وفق معايير الحوكمة: قبول المخاطر يخضع لصلاحية مجلس الإدارة أو لجنة المراجعة أو CEO وفق سقف شهية المخاطر.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 text-xs py-2">
            <div className="space-y-1">
              <label className="font-bold text-foreground block">الجهة المخولة باعتماد قبول الخطر:</label>
              <select
                value={authorizedBody}
                onChange={(e) => setAuthorizedBody(e.target.value as any)}
                className="w-full bg-background border border-border rounded-xl p-2 text-xs text-foreground focus:outline-none"
              >
                <option value="Audit Committee">لجنة المراجعة (Audit Committee)</option>
                <option value="Board of Directors">مجلس الإدارة (Board of Directors)</option>
                <option value="Chief Executive Officer (CEO)">الرئيس التنفيذي (CEO)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-foreground block">مبررات عدم اتخاذ إجراء تصحيحي (Rationale):</label>
              <Textarea
                placeholder="اذكر أسباب عدم المعالجة (مثل تكلفة تفوق العائد، خطة استبدال لنظام العمل، إلخ)..."
                value={acceptanceRationale}
                onChange={(e) => setAcceptanceRationale(e.target.value)}
                className="text-xs h-24"
              />
            </div>
          </div>

          <DialogFooter className="sm:justify-between gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsRiskAcceptanceModalOpen(false)}
              className="text-xs"
            >
              إلغاء
            </Button>
            <Button
              size="sm"
              onClick={handleRecordRiskAcceptance}
              disabled={!acceptanceRationale}
              className="text-xs font-bold gap-1"
            >
              <Check className="w-3.5 h-3.5" />
              حفظ وتوثيق قبول الخطر
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========================================================================= */}
      {/* 6. MODALS: ATTACH EVIDENCE */}
      {/* ========================================================================= */}
      <Dialog open={isEvidenceUploadOpen} onOpenChange={setIsEvidenceUploadOpen}>
        <DialogContent className="max-w-md text-right font-sans" dir="rtl">
          <DialogHeader className="text-right space-y-1">
            <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
              <Upload className="w-5 h-5 text-primary" />
              إرفاق وثيقة إثبات إنجاز الإجراء التصحيحي
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              يتم ربط كل وثيقة ببصمة تشفير رقمية SHA-256 وحفظها في خزينة الأدلة.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 text-xs py-2">
            <div className="space-y-1">
              <label className="font-bold text-foreground block">اسم المستند أو المرفق:</label>
              <input
                type="text"
                placeholder="مثال: ERP_HardStop_Configuration_Signoff.pdf"
                value={newEvidenceName}
                onChange={(e) => setNewEvidenceName(e.target.value)}
                className="w-full bg-background border border-border rounded-xl p-2 text-xs text-foreground focus:outline-none"
              />
            </div>
          </div>

          <DialogFooter className="sm:justify-between gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEvidenceUploadOpen(false)}
              className="text-xs"
            >
              إلغاء
            </Button>
            <Button
              size="sm"
              onClick={handleUploadEvidence}
              disabled={!newEvidenceName}
              className="text-xs font-bold gap-1"
            >
              <Check className="w-3.5 h-3.5" />
              تأكيد إرفاق الدليل
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========================================================================= */}
      {/* 7. MODALS: NEW ACTION PLAN CREATOR */}
      {/* ========================================================================= */}
      <Dialog open={isNewPlanOpen} onOpenChange={setIsNewPlanOpen}>
        <DialogContent className="max-w-lg text-right font-sans" dir="rtl">
          <DialogHeader className="text-right space-y-1">
            <DialogTitle className="text-base font-bold text-foreground flex items-center gap-2">
              <Plus className="w-5 h-5 text-primary" />
              تسجيل خطة معالجة معتمدة جديدة (New CAP)
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              إدراج خطة تصحيحية معتمدة من الإدارة التنفيذية وربطها بالملاحظة ومراحل التنفيذ.
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 text-xs py-2">
            <div className="space-y-1">
              <label className="font-bold text-foreground block">مرجع الملاحظة:</label>
              <input
                type="text"
                defaultValue="FND-2026-020"
                className="w-full bg-background border border-border rounded-xl p-2 text-xs font-mono text-foreground focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="font-bold text-foreground block">عنوان الملاحظة:</label>
              <input
                type="text"
                defaultValue="تأخر سداد مستحقات موردي المشروعات لأكثر من 60 يوماً"
                className="w-full bg-background border border-border rounded-xl p-2 text-xs text-foreground focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="font-bold text-foreground block">المسؤول عن التنفيذ:</label>
                <input
                  type="text"
                  defaultValue="عبدالعزيز القحطاني"
                  className="w-full bg-background border border-border rounded-xl p-2 text-xs text-foreground focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="font-bold text-foreground block">تاريخ الاستحقاق المستهدف:</label>
                <input
                  type="date"
                  defaultValue="2026-11-30"
                  className="w-full bg-background border border-border rounded-xl p-2 text-xs text-foreground focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="font-bold text-foreground block">الإجراء التصحيحي المستدام:</label>
              <Textarea
                defaultValue="إعادة هيكلة مسار اعتماد الفواتير وربطه بـ ERP مع التنبيه الآلي قبل استحقاق الفواتير بـ 15 يوماً."
                className="text-xs h-20"
              />
            </div>
          </div>

          <DialogFooter className="sm:justify-between gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsNewPlanOpen(false)}
              className="text-xs"
            >
              إلغاء
            </Button>
            <Button
              size="sm"
              onClick={() => {
                const newPlan: RemediationActionPlan = {
                  id: `CAP-2026-${Date.now().toString().slice(-3)}`,
                  planRef: `CAP-FIN-${Date.now().toString().slice(-3)}`,
                  findingRef: "FND-2026-020",
                  findingTitle: "تأخر سداد مستحقات موردي المشروعات لأكثر من 60 يوماً",
                  findingSeverity: "Medium",
                  financialExposureSAR: 550000,
                  department: "الإدارة المالية والمشتريات",
                  actionOwner: "عبدالعزيز القحطاني",
                  actionOwnerRole: "مدير المدفوعات",
                  correctiveActionStatement: "إعادة هيكلة مسار اعتماد الفواتير وربطه بـ ERP مع التنبيه الآلي قبل استحقاق الفواتير بـ 15 يوماً.",
                  rootCauseDescription: "تشتت التواقيع الورقية وتأخر مديري المشاريع في تأكيد استلام الأعمال.",
                  startDate: new Date().toISOString().split("T")[0],
                  targetDueDate: "2026-11-30",
                  daysRemainingOrOverdue: 47,
                  escalationLevel: "ON_TRACK",
                  preDueAlertTriggered: false,
                  remediationStage: "IN_PROGRESS",
                  stageTimestamps: {
                    planApprovedDate: new Date().toISOString().split("T")[0],
                  },
                  milestones: [
                    { id: "M1", title: "مراجعة الدورة المستندية", percentage: 50, targetDate: "2026-11-10", completedDate: null, owner: "المدفوعات", status: "In Progress" },
                    { id: "M2", title: "تفعيل التنبيهات في SAP", percentage: 50, targetDate: "2026-11-30", completedDate: null, owner: "التقنية", status: "In Progress" },
                  ],
                  evidences: [],
                  extensionRequests: [],
                  verificationTest: null,
                  riskAcceptance: null,
                };
                setPlans([newPlan, ...plans]);
                setIsNewPlanOpen(false);
              }}
              className="text-xs font-bold gap-1"
            >
              <Check className="w-3.5 h-3.5" />
              حفظ واعتماد الخطة
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
