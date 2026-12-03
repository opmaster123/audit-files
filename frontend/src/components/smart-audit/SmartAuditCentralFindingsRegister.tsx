import React, { useState } from "react";
import {
  FileText,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Scale,
  FileCheck2,
  Lock,
  Layers,
  Search,
  Filter,
  Plus,
  ArrowRight,
  HelpCircle,
  Building2,
  Calendar,
  UserCheck,
  Send,
  Eye,
  Settings2,
  FileSpreadsheet,
  AlertOctagon,
  RefreshCw,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Shield,
  Briefcase,
  History,
  Check,
  X,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  CentralAuditFindingRecord,
  SeverityDefinitionConfig,
  FindingSeverityLevel,
  ManagementResponseRecord,
  ProfessionalDisputeRecord,
  VerificationResultRecord,
} from "./smart-audit-types";
import {
  INITIAL_SEVERITY_CONFIGS,
  INITIAL_CENTRAL_FINDINGS,
} from "./smart-audit-findings-register-mock-data";

export default function SmartAuditCentralFindingsRegister() {
  // State
  const [findings, setFindings] = useState<CentralAuditFindingRecord[]>(INITIAL_CENTRAL_FINDINGS);
  const [severityConfigs, setSeverityConfigs] = useState<SeverityDefinitionConfig[]>(INITIAL_SEVERITY_CONFIGS);
  const [selectedFindingId, setSelectedFindingId] = useState<string>(findings[0]?.id || "");
  const [activeSubTab, setActiveSubTab] = useState<string>("register");
  
  // Filters
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [severityFilter, setSeverityFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  // New Finding Dialog
  const [isNewFindingOpen, setIsNewFindingOpen] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState("");
  const [newEngagement, setNewEngagement] = useState("ENG-2026-Q1-01: دورة المشتريات والتعاقدات");
  const [newSeverity, setNewSeverity] = useState<FindingSeverityLevel>("HIGH");
  const [newCondition, setNewCondition] = useState("");
  const [newCriteria, setNewCriteria] = useState("");
  const [newRootCause, setNewRootCause] = useState("");
  const [newConsequence, setNewConsequence] = useState("");
  const [newRecommendation, setNewRecommendation] = useState("");
  const [newFinancialExposure, setNewFinancialExposure] = useState<number>(0);

  // New Verification Dialog
  const [isVerificationOpen, setIsVerificationOpen] = useState<boolean>(false);
  const [vrVerifier, setVrVerifier] = useState("أ. عبد الله الشمري (مراجع أول)");
  const [vrMethod, setVrMethod] = useState<"Re-testing Sample" | "Inspection of System Logs" | "Interview & Observation">("Inspection of System Logs");
  const [vrStatus, setVrStatus] = useState<"FULLY_RESOLVED" | "PARTIALLY_RESOLVED" | "INEFFECTIVE_ACTION" | "REOPENED">("FULLY_RESOLVED");
  const [vrNotes, setVrNotes] = useState("");
  const [vrWorkingPaperRef, setVrWorkingPaperRef] = useState("WP-VERIF-2026-02");

  // Dispute Escalation Dialog
  const [isDisputeOpen, setIsDisputeOpen] = useState<boolean>(false);
  const [disputeManagementObjection, setDisputeManagementObjection] = useState("");
  const [disputeCaeAssessment, setDisputeCaeAssessment] = useState("");
  const [disputeResolution, setDisputeResolution] = useState("");

  // Edit Severity Definition Dialog
  const [isSeverityConfigOpen, setIsSeverityConfigOpen] = useState<boolean>(false);
  const [editingSeverityConfig, setEditingSeverityConfig] = useState<SeverityDefinitionConfig | null>(null);

  // Management Reply Inline Edit
  const [isEditingManagementReply, setIsEditingManagementReply] = useState<boolean>(false);
  const [editRespondentName, setEditRespondentName] = useState("");
  const [editAgreementStatus, setEditAgreementStatus] = useState<"AGREED" | "PARTIALLY_AGREED" | "DISAGREED">("AGREED");
  const [editManagementComments, setEditManagementComments] = useState("");
  const [editProposedAction, setEditProposedAction] = useState("");
  const [editActionOwner, setEditActionOwner] = useState("");
  const [editTargetDate, setEditTargetDate] = useState("");

  const selectedFinding = findings.find((f) => f.id === selectedFindingId) || findings[0];

  // Filter findings
  const filteredFindings = findings.filter((f) => {
    const matchSearch =
      f.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.findingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.engagementTitle.toLowerCase().includes(searchQuery.toLowerCase());
    const matchSeverity = severityFilter === "ALL" || f.severity === severityFilter;
    const matchStatus = statusFilter === "ALL" || f.status === statusFilter;
    return matchSearch && matchSeverity && matchStatus;
  });

  // KPI Calculations
  const totalFindings = findings.length;
  const criticalCount = findings.filter((f) => f.severity === "CRITICAL").length;
  const highCount = findings.filter((f) => f.severity === "HIGH").length;
  const disputedCount = findings.filter((f) => f.status === "DISPUTED").length;
  const closedCount = findings.filter((f) => f.status === "CLOSED_VERIFIED").length;
  const inRemediationCount = findings.filter((f) => ["IN_REMEDIATION", "ACTION_PLAN_COMMITTED"].includes(f.status)).length;
  const totalFinancialExposure = findings.reduce((acc, curr) => acc + (curr.financialExposureSAR || 0), 0);

  // Handlers
  const handleCreateFinding = () => {
    if (!newTitle.trim()) return;
    const newRecord: CentralAuditFindingRecord = {
      id: `fnd-rec-${Date.now()}`,
      findingNumber: `FND-2026-00${findings.length + 1}`,
      engagementRef: "ENG-2026-Q1-01",
      engagementTitle: newEngagement,
      title: newTitle,
      condition: newCondition || "وصف تفصيلي للحالة الفعلية تم رصده ميدانياً في أوراق العمل.",
      criteria: newCriteria || "المعيار المرجعي والسياسات المعتمدة ذات الصلة بالموضوع.",
      rootCause: newRootCause || "السبب الجذري الكامن وراء الانحراف الرقابي المرصود.",
      consequence: newConsequence || "الأثر المالي والتشغيلي والمخاطر المترتبة على الحالة.",
      financialExposureSAR: Number(newFinancialExposure) || 0,
      supportingEvidence: [
        { id: `ev-${Date.now()}-1`, refNo: `EV-${Date.now().toString().slice(-4)}`, title: "مستندات فحص العينة المؤيدة للملاحظة" }
      ],
      severity: newSeverity,
      severityAr: newSeverity === "CRITICAL" ? "حرجة جداً" : newSeverity === "HIGH" ? "عالية الخطورة" : newSeverity === "MEDIUM" ? "متوسطة الخطورة" : "منخفضة",
      recommendation: newRecommendation || "توصية تصحيحية مستدامة لمعالجة السبب الجذري وضمان عدم التكرار.",
      managementResponse: {
        id: `resp-${Date.now()}`,
        respondentName: "بانتظار تعيين ممثل الإدارة",
        respondentTitle: "مدير الإدارة المعنية",
        department: "الإدارة محل الفحص",
        responseDate: new Date().toISOString().split("T")[0],
        agreementStatus: "AGREED",
        agreementStatusAr: "قيد المراجعة وإبداء الرأي",
        managementComments: "تم استلام مسودة الملاحظة، وجارٍ صياغة الرد الرسمي وإعداد خطة العمل التصحيحية.",
        proposedActionPlan: "تحديد الخطوات الإجرائية اللازمة لتنفيذ التوصيات.",
        actionOwner: "مدير القسم التشغيلي",
        targetDate: "2026-05-30",
        managementEvidenceRefs: [],
      },
      competentApproval: {
        approvedBy: "د. سلمان الدوسري",
        approvalRole: "الرئيس التنفيذي للمراجعة الداخلية (CAE)",
        approvalDate: new Date().toISOString().split("T")[0],
        isApproved: false,
        approvalNotes: "مسودة قيد المراجعة الفنية من المشرف واعتماد رئيس المراجعة.",
      },
      status: "PENDING_MANAGEMENT_RESPONSE",
      statusAr: "بانتظار رد الإدارة محل المراجعة",
      verificationResults: [],
      isAuditorFindingImmutable: true,
    };

    setFindings([newRecord, ...findings]);
    setSelectedFindingId(newRecord.id);
    setIsNewFindingOpen(false);
    resetNewForm();
  };

  const resetNewForm = () => {
    setNewTitle("");
    setNewCondition("");
    setNewCriteria("");
    setNewRootCause("");
    setNewConsequence("");
    setNewRecommendation("");
    setNewFinancialExposure(0);
  };

  const handleSaveManagementReply = () => {
    if (!selectedFinding) return;
    const updatedFindings = findings.map((f) => {
      if (f.id === selectedFinding.id) {
        return {
          ...f,
          managementResponse: {
            ...f.managementResponse,
            respondentName: editRespondentName || f.managementResponse.respondentName,
            agreementStatus: editAgreementStatus,
            agreementStatusAr:
              editAgreementStatus === "AGREED"
                ? "موافقة تامة مع الملاحظة"
                : editAgreementStatus === "PARTIALLY_AGREED"
                ? "موافقة جزئية مع تقديم مبررات"
                : "اعتراض وعدم اتفاق مهني",
            managementComments: editManagementComments || f.managementResponse.managementComments,
            proposedActionPlan: editProposedAction || f.managementResponse.proposedActionPlan,
            actionOwner: editActionOwner || f.managementResponse.actionOwner,
            targetDate: editTargetDate || f.managementResponse.targetDate,
            responseDate: new Date().toISOString().split("T")[0],
          },
          status: editAgreementStatus === "DISAGREED" ? ("DISPUTED" as const) : ("ACTION_PLAN_COMMITTED" as const),
          statusAr: editAgreementStatus === "DISAGREED" ? "خلاف مهني مصعد للجنة المراجعة" : "خطة المعالجة معتمدة وملزمة",
        };
      }
      return f;
    });
    setFindings(updatedFindings);
    setIsEditingManagementReply(false);
  };

  const handleAddVerificationResult = () => {
    if (!selectedFinding || !vrNotes.trim()) return;
    const newVR: VerificationResultRecord = {
      id: `vr-${Date.now()}`,
      verifierName: vrVerifier,
      verifierRole: "مراجع داخلي معتمد",
      verificationDate: new Date().toISOString().split("T")[0],
      method: vrMethod,
      status: vrStatus,
      statusAr:
        vrStatus === "FULLY_RESOLVED"
          ? "معالجة تامة ومستدامة"
          : vrStatus === "PARTIALLY_RESOLVED"
          ? "معالجة جزئية مؤكدة"
          : vrStatus === "INEFFECTIVE_ACTION"
          ? "إجراء تصحيحي غير فعال"
          : "إعادة فتح الملاحظة",
      verificationNotes: vrNotes,
      followUpWorkingPaperRef: vrWorkingPaperRef,
    };

    const updatedFindings = findings.map((f) => {
      if (f.id === selectedFinding.id) {
        const newStatus = vrStatus === "FULLY_RESOLVED" ? ("CLOSED_VERIFIED" as const) : ("IN_REMEDIATION" as const);
        const newStatusAr = vrStatus === "FULLY_RESOLVED" ? "مغلقة بعد التحقق الميداني والتوثيق" : "قيد تنفيذ المعالجة";
        return {
          ...f,
          verificationResults: [newVR, ...f.verificationResults],
          status: newStatus,
          statusAr: newStatusAr,
        };
      }
      return f;
    });

    setFindings(updatedFindings);
    setIsVerificationOpen(false);
    setVrNotes("");
  };

  const handleEscalateDispute = () => {
    if (!selectedFinding || !disputeManagementObjection.trim()) return;
    const newDispute: ProfessionalDisputeRecord = {
      id: `disp-${Date.now()}`,
      disputeTitle: `خلاف مهني بشأن الملاحظة ${selectedFinding.findingNumber}`,
      auditorConclusion: selectedFinding.condition + " - " + selectedFinding.criteria,
      managementObjection: disputeManagementObjection,
      caeAssessment: disputeCaeAssessment || "تمت دراسة مبررات الإدارة والتأكيد على ثبوت النتيجة الرقابية مع حفظ حق الإدارة في العرض على اللجنة.",
      auditCommitteeResolution: disputeResolution || "قيد العرض في جدول أعمال اجتماع لجنة المراجعة القادم للفصل النهائي.",
      isEscalatedToBoard: true,
      recordedAt: new Date().toISOString().split("T")[0],
    };

    const updatedFindings = findings.map((f) => {
      if (f.id === selectedFinding.id) {
        return {
          ...f,
          status: "DISPUTED" as const,
          statusAr: "خلاف مهني مصعد للجنة المراجعة",
          professionalDispute: newDispute,
        };
      }
      return f;
    });

    setFindings(updatedFindings);
    setIsDisputeOpen(false);
    setDisputeManagementObjection("");
    setDisputeCaeAssessment("");
    setDisputeResolution("");
  };

  const handleSaveSeverityConfig = () => {
    if (!editingSeverityConfig) return;
    const updated = severityConfigs.map((cfg) =>
      cfg.level === editingSeverityConfig.level ? editingSeverityConfig : cfg
    );
    setSeverityConfigs(updated);
    setIsSeverityConfigOpen(false);
    setEditingSeverityConfig(null);
  };

  const getSeverityBadge = (sev: FindingSeverityLevel) => {
    switch (sev) {
      case "CRITICAL":
        return <Badge className="bg-destructive/15 text-destructive border-destructive/30 font-bold">حرجة جداً (Critical)</Badge>;
      case "HIGH":
        return <Badge className="bg-destructive/10 text-destructive border-destructive/20 font-semibold">عالية (High)</Badge>;
      case "MEDIUM":
        return <Badge className="bg-warning/15 text-warning border-warning/30 font-medium">متوسطة (Medium)</Badge>;
      case "LOW":
        return <Badge className="bg-info/15 text-info border-info/30 font-normal">منخفضة (Low)</Badge>;
      default:
        return <Badge variant="outline">{sev}</Badge>;
    }
  };

  const getStatusBadge = (st: CentralAuditFindingRecord["status"]) => {
    switch (st) {
      case "CLOSED_VERIFIED":
        return <Badge className="bg-success/15 text-success border-success/30 font-bold gap-1"><CheckCircle2 className="w-3 h-3" /> مغلقة ومعتمدة</Badge>;
      case "DISPUTED":
        return <Badge className="bg-destructive/15 text-destructive border-destructive/30 font-bold gap-1"><Scale className="w-3 h-3" /> خلاف مهني مصعد</Badge>;
      case "REMEDIATED_PENDING_VERIFICATION":
        return <Badge className="bg-info/15 text-info border-info/30 font-semibold gap-1"><Clock className="w-3 h-3" /> بانتظار التحقق</Badge>;
      case "IN_REMEDIATION":
        return <Badge className="bg-warning/15 text-warning border-warning/30 font-semibold gap-1"><RefreshCw className="w-3 h-3" /> قيد المعالجة</Badge>;
      case "ACTION_PLAN_COMMITTED":
        return <Badge className="bg-primary/15 text-primary border-primary/30 font-semibold gap-1"><Check className="w-3 h-3" /> خطة ملزمة</Badge>;
      default:
        return <Badge variant="outline" className="border-border text-muted-foreground">{st}</Badge>;
    }
  };

  return (
    <div className="space-y-6 text-foreground font-sans text-right" dir="rtl">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-primary/10 text-primary">
              <FileSpreadsheet className="w-6 h-6" />
            </span>
            <div>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight">
                السجل المركزي للملاحظات ونتائج المراجعة
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground mt-0.5">
                منظومة موحدة لإدارة دورة الملاحظات، حوكمة الردود، وتوثيق الخلافات المهنية وحماية استقلالية نتيجة المراجع
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setActiveSubTab("severity_matrix")}
            className="border-border text-xs gap-1.5"
          >
            <Settings2 className="w-4 h-4 text-muted-foreground" />
            معايير الخطورة والتصعيد
          </Button>

          <Dialog open={isNewFindingOpen} onOpenChange={setIsNewFindingOpen}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 shadow-sm">
                <Plus className="w-4 h-4" />
                تسجيل ملاحظة جديدة
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto text-right font-sans" dir="rtl">
              <DialogHeader>
                <DialogTitle className="text-lg font-bold flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary" />
                  تسجيل ملاحظة رقابية جديدة في السجل المركزي
                </DialogTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  إدخال الأركان الأساسية للملاحظة وفق المنهجية الخماسية (5C) مع ضمان حماية استقلالية النتيجة
                </CardDescription>
              </DialogHeader>

              <div className="space-y-4 py-2 text-xs">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold block mb-1">عنوان الملاحظة الرقابية *</label>
                    <Input
                      value={newTitle}
                      onChange={(e) => setNewTitle(e.target.value)}
                      placeholder="مثال: صرف فواتير دون استلام مخزني فعلي..."
                      className="text-xs"
                    />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">مهمة المراجعة المرتبطة *</label>
                    <Input
                      value={newEngagement}
                      onChange={(e) => setNewEngagement(e.target.value)}
                      className="text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold block mb-1">درجة الخطورة والأهمية النسبية *</label>
                    <Select value={newSeverity} onValueChange={(v: FindingSeverityLevel) => setNewSeverity(v)}>
                      <SelectTrigger className="text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="CRITICAL">حرجة جداً (Critical) - مجلس الإدارة واللجنة</SelectItem>
                        <SelectItem value="HIGH">عالية (High) - الإدارة العليا واللجنة</SelectItem>
                        <SelectItem value="MEDIUM">متوسطة (Medium) - مدراء الإدارات العامة</SelectItem>
                        <SelectItem value="LOW">منخفضة (Low) - رؤساء الأقسام</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <label className="font-bold block mb-1">الأثر المالي التقريبي المعرض للخطر (ريال) *</label>
                    <Input
                      type="number"
                      value={newFinancialExposure}
                      onChange={(e) => setNewFinancialExposure(Number(e.target.value))}
                      placeholder="0"
                      className="text-xs font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold block mb-1">١. وصف الحالة الفعلية (Condition) *</label>
                  <Textarea
                    value={newCondition}
                    onChange={(e) => setNewCondition(e.target.value)}
                    placeholder="ما الذي تم اكتشافه فعلياً أثناء الفحص الميداني أو تحليل البيانات؟"
                    rows={2}
                    className="text-xs"
                  />
                </div>

                <div>
                  <label className="font-bold block mb-1">٢. المعيار أو المتطلب المرجعي (Criteria) *</label>
                  <Textarea
                    value={newCriteria}
                    onChange={(e) => setNewCriteria(e.target.value)}
                    placeholder="ما هي السياسة، اللائحة، العقد، أو المعيار الرقابي الواجب اتباعه؟"
                    rows={2}
                    className="text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <label className="font-bold block mb-1">٣. السبب الجذري (Root Cause) *</label>
                    <Textarea
                      value={newRootCause}
                      onChange={(e) => setNewRootCause(e.target.value)}
                      placeholder="لماذا حدث هذا الانحراف؟ (خلل نظامي، نقص كفاءة، غياب صلاحيات...)"
                      rows={2}
                      className="text-xs"
                    />
                  </div>
                  <div>
                    <label className="font-bold block mb-1">٤. الأثر أو المخاطر الناتجة (Consequence) *</label>
                    <Textarea
                      value={newConsequence}
                      onChange={(e) => setNewConsequence(e.target.value)}
                      placeholder="ما هو الضرر المالي، التشغيلي، السمعي، أو النظامي المترتب؟"
                      rows={2}
                      className="text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-bold block mb-1">٥. التوصية الرقابية المستدامة (Recommendation) *</label>
                  <Textarea
                    value={newRecommendation}
                    onChange={(e) => setNewRecommendation(e.target.value)}
                    placeholder="الإجراء الرقابي المقترح لمعالجة السبب الجذري ومنع تكرار الملاحظة مستقبلاً."
                    rows={2}
                    className="text-xs"
                  />
                </div>
              </div>

              <DialogFooter className="gap-2 sm:gap-0">
                <Button variant="outline" size="sm" onClick={() => setIsNewFindingOpen(false)}>
                  إلغاء
                </Button>
                <Button size="sm" className="bg-primary text-primary-foreground font-bold" onClick={handleCreateFinding}>
                  حفظ وتسجيل في السجل المركزي
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* KPI STATS ROW */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <Card className="bg-card border-border shadow-xs">
          <CardContent className="p-3">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-medium">إجمالي الملاحظات</span>
              <FileSpreadsheet className="w-4 h-4 text-primary" />
            </div>
            <div className="text-xl font-black text-foreground">{totalFindings}</div>
            <div className="text-[10px] text-muted-foreground mt-0.5">مسجلة بالسجل المركزي</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-xs">
          <CardContent className="p-3">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-medium">ملاحظات حرجة</span>
              <ShieldAlert className="w-4 h-4 text-destructive" />
            </div>
            <div className="text-xl font-black text-destructive">{criticalCount}</div>
            <div className="text-[10px] text-muted-foreground mt-0.5">تتطلب تصعيداً فورياً</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-xs">
          <CardContent className="p-3">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-medium">عالية الخطورة</span>
              <AlertTriangle className="w-4 h-4 text-warning" />
            </div>
            <div className="text-xl font-black text-warning">{highCount}</div>
            <div className="text-[10px] text-muted-foreground mt-0.5">مهلة معالجة 30 يوماً</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-xs">
          <CardContent className="p-3">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-medium">خلافات مهنية</span>
              <Scale className="w-4 h-4 text-destructive" />
            </div>
            <div className="text-xl font-black text-foreground">{disputedCount}</div>
            <div className="text-[10px] text-muted-foreground mt-0.5">مصعدة للجنة المراجعة</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-xs">
          <CardContent className="p-3">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-medium">قيد المعالجة</span>
              <RefreshCw className="w-4 h-4 text-info" />
            </div>
            <div className="text-xl font-black text-foreground">{inRemediationCount}</div>
            <div className="text-[10px] text-muted-foreground mt-0.5">بانتظار استكمال الخطط</div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border shadow-xs">
          <CardContent className="p-3">
            <div className="flex items-center justify-between text-muted-foreground mb-1">
              <span className="text-xs font-medium">مغلقة بالتحقق</span>
              <CheckCircle2 className="w-4 h-4 text-success" />
            </div>
            <div className="text-xl font-black text-success">{closedCount}</div>
            <div className="text-[10px] text-muted-foreground mt-0.5">إغلاق ميداني معتمد</div>
          </CardContent>
        </Card>
      </div>

      {/* IMMUTABILITY BANNER (حماية استقلالية وقطعية نتيجة المراجع) */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <span className="p-1.5 rounded-lg bg-primary/10 text-primary">
            <Lock className="w-4 h-4" />
          </span>
          <div>
            <span className="font-bold text-foreground">
              مبدأ قطعية وتوثيق نتيجة المراجع (Auditor Finding Immutability):
            </span>{" "}
            <span className="text-muted-foreground">
              تضمن المنصة حق الإدارة الكامل في الرد وتقديم الأدلة والتوضيحات، مع الحظر القطعي لحذف الملاحظة أو التلاعب بنص نتيجة المراجع أو تخفيض أهميتها من قبل أي جهة تنفيذية.
            </span>
          </div>
        </div>
        <Badge className="bg-primary/10 text-primary border-primary/20 text-[10px] shrink-0 font-bold">
          معيار IIA 2420 & 1110
        </Badge>
      </div>

      {/* MAIN CONTENT TABS */}
      <Tabs value={activeSubTab} onValueChange={setActiveSubTab} className="space-y-4">
        <TabsList className="bg-card border border-border p-1 rounded-xl grid grid-cols-2 sm:grid-cols-5 max-w-3xl h-auto gap-1">
          <TabsTrigger value="register" className="text-xs font-bold py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            السجل المركزي (5C)
          </TabsTrigger>
          <TabsTrigger value="dossier" className="text-xs font-bold py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            الملف المتكامل (15 عنصر)
          </TabsTrigger>
          <TabsTrigger value="disputes" className="text-xs font-bold py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            الردود والخلافات المهنية
          </TabsTrigger>
          <TabsTrigger value="verification" className="text-xs font-bold py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            التحقق من المعالجة
          </TabsTrigger>
          <TabsTrigger value="severity_matrix" className="text-xs font-bold py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            منهجية الخطورة والتصعيد
          </TabsTrigger>
        </TabsList>

        {/* ========================================================================================= */}
        {/* SUBTAB 1: CENTRAL REGISTER VIEW */}
        {/* ========================================================================================= */}
        <TabsContent value="register" className="space-y-4">
          {/* SEARCH & FILTER BAR */}
          <div className="flex flex-col sm:flex-row items-center gap-3 bg-card border border-border p-3 rounded-xl">
            <div className="relative flex-1 w-full">
              <Search className="w-4 h-4 absolute right-3 top-2.5 text-muted-foreground" />
              <Input
                placeholder="ابحث برقم الملاحظة، العنوان، أو اسم المهمة..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pr-9 text-xs"
              />
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Select value={severityFilter} onValueChange={setSeverityFilter}>
                <SelectTrigger className="w-[140px] text-xs">
                  <SelectValue placeholder="درجة الخطورة" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">جميع المستويات</SelectItem>
                  <SelectItem value="CRITICAL">حرجة جداً</SelectItem>
                  <SelectItem value="HIGH">عالية</SelectItem>
                  <SelectItem value="MEDIUM">متوسطة</SelectItem>
                  <SelectItem value="LOW">منخفضة</SelectItem>
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-[160px] text-xs">
                  <SelectValue placeholder="حالة الملاحظة" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ALL">جميع الحالات</SelectItem>
                  <SelectItem value="IN_REMEDIATION">قيد المعالجة</SelectItem>
                  <SelectItem value="DISPUTED">خلاف مهني مصعد</SelectItem>
                  <SelectItem value="ACTION_PLAN_COMMITTED">خطة ملزمة</SelectItem>
                  <SelectItem value="REMEDIATED_PENDING_VERIFICATION">بانتظار التحقق</SelectItem>
                  <SelectItem value="CLOSED_VERIFIED">مغلقة بعد التحقق</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* TABLE / CARDS OF FINDINGS */}
          <div className="grid grid-cols-1 gap-3">
            {filteredFindings.map((finding) => {
              const isSelected = finding.id === selectedFindingId;
              return (
                <div
                  key={finding.id}
                  onClick={() => setSelectedFindingId(finding.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer ${
                    isSelected
                      ? "border-primary bg-primary/5 shadow-xs"
                      : "border-border bg-card hover:border-primary/40"
                  }`}
                >
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-2 border-b border-border/60 pb-3 mb-3">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-muted text-foreground border border-border">
                        {finding.findingNumber}
                      </span>
                      <h3 className="font-bold text-sm text-foreground hover:text-primary transition-colors">
                        {finding.title}
                      </h3>
                      {finding.isAuditorFindingImmutable && (
                        <span title="نتيجة مستقلة محصنة ضد التعديل">
                          <Lock className="w-3.5 h-3.5 text-primary" />
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {getSeverityBadge(finding.severity)}
                      {getStatusBadge(finding.status)}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs text-muted-foreground mb-3">
                    <div>
                      <span className="font-bold text-foreground block mb-0.5">المهمة الرقابية:</span>
                      <span className="line-clamp-1">{finding.engagementTitle}</span>
                    </div>
                    <div>
                      <span className="font-bold text-foreground block mb-0.5">مسؤول المعالجة (الإدارة):</span>
                      <span>{finding.managementResponse.actionOwner} ({finding.managementResponse.department})</span>
                    </div>
                    <div>
                      <span className="font-bold text-foreground block mb-0.5">الأثر المالي والتاريخ المستهدف:</span>
                      <span className="font-mono text-foreground font-semibold">
                        {finding.financialExposureSAR > 0 ? `${finding.financialExposureSAR.toLocaleString()} ريال` : "أثر تشغيلي / سمعي"}
                      </span>
                      <span className="mx-1.5">•</span>
                      <span>{finding.managementResponse.targetDate}</span>
                    </div>
                  </div>

                  {/* MINI 5C EXPANDER */}
                  <div className="bg-muted/40 rounded-lg p-2.5 text-xs grid grid-cols-1 sm:grid-cols-2 gap-2 border border-border/50">
                    <div>
                      <span className="font-bold text-foreground">الحالة الفعلية: </span>
                      <span className="text-muted-foreground line-clamp-1">{finding.condition}</span>
                    </div>
                    <div>
                      <span className="font-bold text-foreground">التوصية المستدامة: </span>
                      <span className="text-muted-foreground line-clamp-1">{finding.recommendation}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3 pt-2 text-[11px] text-muted-foreground">
                    <div className="flex items-center gap-3">
                      <span>الأدلة المؤيدة: <strong className="text-foreground">{finding.supportingEvidence.length}</strong></span>
                      <span>عمليات التحقق الميداني: <strong className="text-foreground">{finding.verificationResults.length}</strong></span>
                      {finding.professionalDispute && (
                        <span className="text-destructive font-bold flex items-center gap-1">
                          <Scale className="w-3 h-3" />
                          يوجد خلاف مهني موثق
                        </span>
                      )}
                    </div>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedFindingId(finding.id);
                        setActiveSubTab("dossier");
                      }}
                      className="text-xs text-primary hover:text-primary/90 p-0 h-auto font-bold gap-1"
                    >
                      عرض الملف المتكامل
                      <ArrowRight className="w-3.5 h-3.5 rotate-180" />
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* ========================================================================================= */}
        {/* SUBTAB 2: INTEGRATED DOSSIER (الملف المتكامل بكافة الـ 15 عنصراً) */}
        {/* ========================================================================================= */}
        <TabsContent value="dossier" className="space-y-4">
          {selectedFinding ? (
            <div className="space-y-4">
              {/* DOSSIER HEADER */}
              <div className="bg-card border border-border p-4 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-black text-sm px-2.5 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20">
                      {selectedFinding.findingNumber}
                    </span>
                    <h2 className="text-base md:text-lg font-bold text-foreground">
                      {selectedFinding.title}
                    </h2>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    المهمة: {selectedFinding.engagementTitle} ({selectedFinding.engagementRef})
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {getSeverityBadge(selectedFinding.severity)}
                  {getStatusBadge(selectedFinding.status)}
                </div>
              </div>

              {/* 15 MANDATORY FIELDS GRID */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* COLUMN 1 & 2: THE 5Cs & EVIDENCE */}
                <div className="lg:col-span-2 space-y-4">
                  {/* CARD: 5Cs CORE */}
                  <Card className="bg-card border-border shadow-xs">
                    <CardHeader className="p-4 border-b border-border/60">
                      <CardTitle className="text-sm font-bold flex items-center gap-2">
                        <Layers className="w-4 h-4 text-primary" />
                        أركان الملاحظة الخمسة (The 5 C's of Internal Audit)
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 space-y-3.5 text-xs">
                      {/* 1. CONDITION */}
                      <div className="p-3 rounded-lg bg-muted/40 border border-border">
                        <div className="font-bold text-foreground flex items-center gap-1.5 mb-1">
                          <span className="w-2 h-2 rounded-full bg-primary" />
                          ١. وصف الحالة الفعلية (Condition) - الواقع المرصود ميدانياً
                        </div>
                        <p className="text-muted-foreground leading-relaxed pr-3.5">
                          {selectedFinding.condition}
                        </p>
                      </div>

                      {/* 2. CRITERIA */}
                      <div className="p-3 rounded-lg bg-muted/40 border border-border">
                        <div className="font-bold text-foreground flex items-center gap-1.5 mb-1">
                          <span className="w-2 h-2 rounded-full bg-info" />
                          ٢. المعيار أو المتطلب المرجعي (Criteria) - ما يجب أن يكون
                        </div>
                        <p className="text-muted-foreground leading-relaxed pr-3.5">
                          {selectedFinding.criteria}
                        </p>
                      </div>

                      {/* 3. ROOT CAUSE */}
                      <div className="p-3 rounded-lg bg-muted/40 border border-border">
                        <div className="font-bold text-foreground flex items-center gap-1.5 mb-1">
                          <span className="w-2 h-2 rounded-full bg-warning" />
                          ٣. السبب الجذري (Root Cause) - لماذا حدث الانحراف؟
                        </div>
                        <p className="text-muted-foreground leading-relaxed pr-3.5">
                          {selectedFinding.rootCause}
                        </p>
                      </div>

                      {/* 4. CONSEQUENCE & FINANCIAL EXPOSURE */}
                      <div className="p-3 rounded-lg bg-muted/40 border border-border">
                        <div className="font-bold text-foreground flex items-center gap-1.5 mb-1">
                          <span className="w-2 h-2 rounded-full bg-destructive" />
                          ٤. الأثر أو المخاطر الناتجة (Consequence) - ما هو الضرر والتعرض المالي؟
                        </div>
                        <p className="text-muted-foreground leading-relaxed pr-3.5 mb-2">
                          {selectedFinding.consequence}
                        </p>
                        <div className="flex items-center gap-2 pr-3.5 text-xs font-mono font-bold text-destructive">
                          <span>الأثر المالي التقديري:</span>
                          <span>{selectedFinding.financialExposureSAR.toLocaleString()} ريال سعودي</span>
                        </div>
                      </div>

                      {/* 5. RECOMMENDATION */}
                      <div className="p-3 rounded-lg bg-primary/5 border border-primary/20">
                        <div className="font-bold text-primary flex items-center gap-1.5 mb-1">
                          <CheckCircle2 className="w-4 h-4 text-primary" />
                          ٥. التوصية الرقابية المستدامة (Recommendation)
                        </div>
                        <p className="text-foreground leading-relaxed whitespace-pre-line pr-3.5 font-medium">
                          {selectedFinding.recommendation}
                        </p>
                      </div>
                    </CardContent>
                  </Card>

                  {/* CARD: SUPPORTING EVIDENCE */}
                  <Card className="bg-card border-border shadow-xs">
                    <CardHeader className="p-4 border-b border-border/60">
                      <CardTitle className="text-sm font-bold flex items-center gap-2">
                        <FileCheck2 className="w-4 h-4 text-info" />
                        الأدلة والقرائن المؤيدة (Supporting Audit Evidence)
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 space-y-2 text-xs">
                      {selectedFinding.supportingEvidence.map((ev) => (
                        <div key={ev.id} className="flex items-center justify-between p-2 rounded bg-muted/50 border border-border">
                          <div className="flex items-center gap-2">
                            <FileText className="w-4 h-4 text-primary" />
                            <span className="font-bold text-foreground">{ev.title}</span>
                          </div>
                          <Badge variant="outline" className="font-mono text-[10px]">{ev.refNo}</Badge>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>

                {/* COLUMN 3: MANAGEMENT RESPONSE, APPROVAL & ACTIONS */}
                <div className="space-y-4">
                  {/* MANAGEMENT RESPONSE CARD */}
                  <Card className="bg-card border-border shadow-xs">
                    <CardHeader className="p-4 border-b border-border/60 flex flex-row items-center justify-between">
                      <CardTitle className="text-sm font-bold flex items-center gap-2">
                        <Building2 className="w-4 h-4 text-warning" />
                        رد الإدارة محل المراجعة
                      </CardTitle>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => {
                          setEditRespondentName(selectedFinding.managementResponse.respondentName);
                          setEditAgreementStatus(selectedFinding.managementResponse.agreementStatus);
                          setEditManagementComments(selectedFinding.managementResponse.managementComments);
                          setEditProposedAction(selectedFinding.managementResponse.proposedActionPlan);
                          setEditActionOwner(selectedFinding.managementResponse.actionOwner);
                          setEditTargetDate(selectedFinding.managementResponse.targetDate);
                          setIsEditingManagementReply(true);
                        }}
                        className="text-xs h-7 gap-1"
                      >
                        تحديث الرد
                      </Button>
                    </CardHeader>
                    <CardContent className="p-4 space-y-3 text-xs">
                      <div>
                        <span className="font-bold text-foreground block mb-0.5">موقف الإدارة:</span>
                        <Badge
                          className={
                            selectedFinding.managementResponse.agreementStatus === "AGREED"
                              ? "bg-success/15 text-success border-success/30"
                              : selectedFinding.managementResponse.agreementStatus === "PARTIALLY_AGREED"
                              ? "bg-warning/15 text-warning border-warning/30"
                              : "bg-destructive/15 text-destructive border-destructive/30"
                          }
                        >
                          {selectedFinding.managementResponse.agreementStatusAr}
                        </Badge>
                      </div>

                      <div>
                        <span className="font-bold text-foreground block mb-0.5">المسؤول عن الرد:</span>
                        <p className="text-muted-foreground">{selectedFinding.managementResponse.respondentName} ({selectedFinding.managementResponse.respondentTitle})</p>
                      </div>

                      <div>
                        <span className="font-bold text-foreground block mb-0.5">إفادة وتوضيحات الإدارة:</span>
                        <p className="text-muted-foreground leading-relaxed bg-muted/40 p-2.5 rounded border border-border">
                          {selectedFinding.managementResponse.managementComments}
                        </p>
                      </div>

                      <div>
                        <span className="font-bold text-foreground block mb-0.5">الإجراء التصحيحي المقترح:</span>
                        <p className="text-foreground font-medium leading-relaxed bg-primary/5 p-2.5 rounded border border-primary/20 whitespace-pre-line">
                          {selectedFinding.managementResponse.proposedActionPlan}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 pt-1 border-t border-border">
                        <div>
                          <span className="font-bold text-foreground block text-[11px]">مالك التنفيذ:</span>
                          <span className="text-muted-foreground text-[11px]">{selectedFinding.managementResponse.actionOwner}</span>
                        </div>
                        <div>
                          <span className="font-bold text-foreground block text-[11px]">تاريخ التنفيذ المستهدف:</span>
                          <span className="font-mono text-muted-foreground text-[11px]">{selectedFinding.managementResponse.targetDate}</span>
                        </div>
                      </div>

                      {selectedFinding.managementResponse.managementEvidenceRefs.length > 0 && (
                        <div className="pt-2 border-t border-border">
                          <span className="font-bold text-foreground block mb-1 text-[11px]">الأدلة المقدمة من الإدارة:</span>
                          <div className="space-y-1">
                            {selectedFinding.managementResponse.managementEvidenceRefs.map((mref, idx) => (
                              <div key={idx} className="text-[11px] text-muted-foreground bg-muted p-1.5 rounded font-mono">
                                {mref}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* COMPETENT APPROVAL CARD */}
                  <Card className="bg-card border-border shadow-xs">
                    <CardHeader className="p-4 border-b border-border/60">
                      <CardTitle className="text-sm font-bold flex items-center gap-2">
                        <UserCheck className="w-4 h-4 text-success" />
                        موافقة المسؤول المختص (Sign-off)
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="p-4 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">المعتمد:</span>
                        <strong className="text-foreground">{selectedFinding.competentApproval.approvedBy}</strong>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">الصفة المهنية:</span>
                        <span>{selectedFinding.competentApproval.approvalRole}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">تاريخ الاعتماد:</span>
                        <span className="font-mono">{selectedFinding.competentApproval.approvalDate}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">حالة الاعتماد:</span>
                        <Badge className="bg-success/15 text-success border-success/30 font-bold">معتمد رسمياً</Badge>
                      </div>
                      {selectedFinding.competentApproval.approvalNotes && (
                        <div className="p-2 rounded bg-muted/60 text-muted-foreground mt-2 border border-border">
                          {selectedFinding.competentApproval.approvalNotes}
                        </div>
                      )}
                    </CardContent>
                  </Card>

                  {/* QUICK ACTIONS */}
                  <div className="flex flex-col gap-2">
                    <Button
                      size="sm"
                      onClick={() => setIsVerificationOpen(true)}
                      className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                      توثيق زيارة تحقق ميداني من المعالجة
                    </Button>

                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setIsDisputeOpen(true)}
                      className="border-destructive/30 text-destructive hover:bg-destructive/10 text-xs font-bold gap-1.5"
                    >
                      <Scale className="w-4 h-4" />
                      توثيق خلاف مهني وتصعيده للجنة المراجعة
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-8 text-center text-muted-foreground bg-card border border-border rounded-xl">
              يرجى اختيار ملاحظة من السجل المركزي لعرض ملفها المتكامل.
            </div>
          )}
        </TabsContent>

        {/* ========================================================================================= */}
        {/* SUBTAB 3: MANAGEMENT REPLIES & DISPUTES */}
        {/* ========================================================================================= */}
        <TabsContent value="disputes" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* FINDINGS LIST */}
            <div className="space-y-2">
              <h3 className="font-bold text-xs text-muted-foreground mb-2">قائمة الملاحظات ذات الردود أو الخلافات</h3>
              {findings.map((f) => (
                <div
                  key={f.id}
                  onClick={() => setSelectedFindingId(f.id)}
                  className={`p-3 rounded-lg border text-xs cursor-pointer transition-all ${
                    selectedFindingId === f.id
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card hover:border-primary/30"
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-mono font-bold text-foreground">{f.findingNumber}</span>
                    {f.professionalDispute ? (
                      <Badge className="bg-destructive/15 text-destructive border-destructive/30 text-[10px]">خلاف مهني</Badge>
                    ) : (
                      <Badge className="bg-success/15 text-success border-success/30 text-[10px]">رد متوافق</Badge>
                    )}
                  </div>
                  <div className="font-bold text-foreground line-clamp-1">{f.title}</div>
                  <div className="text-muted-foreground text-[11px] mt-1">{f.managementResponse.department}</div>
                </div>
              ))}
            </div>

            {/* DISPUTE & REPLY DETAIL */}
            <div className="lg:col-span-2 space-y-4">
              {selectedFinding && (
                <Card className="bg-card border-border shadow-xs">
                  <CardHeader className="p-4 border-b border-border/60">
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-mono text-xs text-primary font-bold">{selectedFinding.findingNumber}</span>
                        <CardTitle className="text-sm font-bold mt-1">{selectedFinding.title}</CardTitle>
                      </div>
                      {selectedFinding.professionalDispute ? (
                        <Badge className="bg-destructive/15 text-destructive border-destructive/30 font-bold gap-1">
                          <Scale className="w-3.5 h-3.5" />
                          خلاف مهني قيد نظر لجنة المراجعة
                        </Badge>
                      ) : (
                        <Badge className="bg-success/15 text-success border-success/30 font-bold gap-1">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          توافق مهني على خطة العمل
                        </Badge>
                      )}
                    </div>
                  </CardHeader>

                  <CardContent className="p-4 space-y-4 text-xs">
                    {/* AUDITOR'S IMMUTABLE FINDING */}
                    <div className="p-3.5 rounded-xl bg-muted/40 border border-border">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-foreground flex items-center gap-1.5">
                          <Lock className="w-4 h-4 text-primary" />
                          خلاصة ونتيجة المراجع الداخلي (ثابتة وغير قابلة للتعديل أو الحذف من الإدارة)
                        </span>
                        <Badge variant="outline" className="text-[10px] text-primary border-primary/30">
                          محمي بنظام الصلاحيات
                        </Badge>
                      </div>
                      <p className="text-foreground leading-relaxed font-medium">
                        {selectedFinding.condition}
                      </p>
                      <div className="mt-2 text-muted-foreground">
                        <strong>المعيار: </strong>{selectedFinding.criteria}
                      </div>
                    </div>

                    {/* MANAGEMENT REBUTTAL / POSITION */}
                    <div className="p-3.5 rounded-xl bg-card border border-border space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-foreground flex items-center gap-1.5">
                          <Building2 className="w-4 h-4 text-warning" />
                          موقف وتوضيحات الإدارة محل المراجعة (حق الرد القانوني والمهني)
                        </span>
                        <span className="text-muted-foreground text-[11px]">
                          التاريخ: {selectedFinding.managementResponse.responseDate}
                        </span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed bg-muted/30 p-2.5 rounded border border-border">
                        {selectedFinding.managementResponse.managementComments}
                      </p>
                      <div className="text-muted-foreground text-[11px]">
                        <strong>المسؤول: </strong>{selectedFinding.managementResponse.respondentName} - {selectedFinding.managementResponse.respondentTitle}
                      </div>
                    </div>

                    {/* DISPUTE TRAIL IF PRESENT */}
                    {selectedFinding.professionalDispute ? (
                      <div className="p-3.5 rounded-xl bg-destructive/5 border border-destructive/20 space-y-3">
                        <div className="font-bold text-destructive flex items-center gap-1.5">
                          <Scale className="w-4 h-4" />
                          ملف الخلاف المهني المصعد (Professional Dispute Dossier)
                        </div>

                        <div className="space-y-2">
                          <div className="bg-card p-2.5 rounded border border-border">
                            <span className="font-bold text-foreground block text-[11px] mb-0.5">جوهر اعتراض الإدارة:</span>
                            <p className="text-muted-foreground text-xs leading-relaxed">
                              {selectedFinding.professionalDispute.managementObjection}
                            </p>
                          </div>

                          <div className="bg-card p-2.5 rounded border border-border">
                            <span className="font-bold text-foreground block text-[11px] mb-0.5">تقييم الرئيس التنفيذي للمراجعة (CAE Assessment):</span>
                            <p className="text-muted-foreground text-xs leading-relaxed">
                              {selectedFinding.professionalDispute.caeAssessment}
                            </p>
                          </div>

                          {selectedFinding.professionalDispute.auditCommitteeResolution && (
                            <div className="bg-primary/5 p-2.5 rounded border border-primary/20">
                              <span className="font-bold text-primary block text-[11px] mb-0.5">قرار الفصل النهائي للجنة المراجعة (Audit Committee Resolution):</span>
                              <p className="text-foreground text-xs font-semibold leading-relaxed">
                                {selectedFinding.professionalDispute.auditCommitteeResolution}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    ) : (
                      <div className="p-4 text-center rounded-xl bg-muted/20 border border-border text-muted-foreground">
                        لا يوجد خلاف مهني مسجل لهذه الملاحظة، الإدارة متوافقة مع التوصيات وخطة العمل ملزمة.
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </TabsContent>

        {/* ========================================================================================= */}
        {/* SUBTAB 4: VERIFICATION TRACKER (متابعة التحقق الميداني من المعالجة) */}
        {/* ========================================================================================= */}
        <TabsContent value="verification" className="space-y-4">
          <div className="bg-card border border-border p-4 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-sm text-foreground">سجل التحقق الميداني وإعادة الاختبار (Fieldwork Verification & Re-testing)</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                توثيق نتائج التحقق الفعلي من قيام الإدارة بتنفيذ التوصيات ومعالجة الثغرات الرقابية قبل إغلاق الملاحظة
              </p>
            </div>
            <Button
              size="sm"
              onClick={() => setIsVerificationOpen(true)}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5"
            >
              <Plus className="w-4 h-4" />
              تسجيل نتيجة تحقق جديدة
            </Button>
          </div>

          <div className="space-y-3">
            {findings.map((finding) => {
              const hasVerifications = finding.verificationResults.length > 0;
              return (
                <div key={finding.id} className="p-4 rounded-xl border border-border bg-card space-y-3">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border/60 pb-2">
                    <div className="flex items-center gap-2">
                      <span className="font-mono font-bold text-xs px-2 py-0.5 rounded bg-muted text-foreground border border-border">
                        {finding.findingNumber}
                      </span>
                      <span className="font-bold text-sm text-foreground">{finding.title}</span>
                    </div>
                    {getStatusBadge(finding.status)}
                  </div>

                  {hasVerifications ? (
                    <div className="space-y-2">
                      {finding.verificationResults.map((vr) => (
                        <div key={vr.id} className="p-3 rounded-lg bg-muted/40 border border-border text-xs space-y-1.5">
                          <div className="flex items-center justify-between flex-wrap gap-2">
                            <div className="flex items-center gap-2">
                              <Badge className={
                                vr.status === "FULLY_RESOLVED"
                                  ? "bg-success/15 text-success border-success/30 font-bold"
                                  : vr.status === "PARTIALLY_RESOLVED"
                                  ? "bg-warning/15 text-warning border-warning/30 font-bold"
                                  : "bg-destructive/15 text-destructive border-destructive/30 font-bold"
                              }>
                                {vr.statusAr}
                              </Badge>
                              <span className="font-bold text-foreground">{vr.verifierName}</span>
                              <span className="text-muted-foreground">({vr.verifierRole})</span>
                            </div>
                            <div className="flex items-center gap-2 text-muted-foreground font-mono text-[11px]">
                              <span>أسلوب التحقق: {vr.method}</span>
                              <span>•</span>
                              <span>التاريخ: {vr.verificationDate}</span>
                            </div>
                          </div>

                          <p className="text-foreground leading-relaxed bg-card p-2 rounded border border-border/60">
                            {vr.verificationNotes}
                          </p>

                          <div className="text-[11px] text-muted-foreground flex items-center justify-between">
                            <span>ورقة عمل المتابعة: <strong className="text-primary font-mono">{vr.followUpWorkingPaperRef}</strong></span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="p-3 rounded-lg bg-muted/20 border border-border/50 text-xs text-muted-foreground text-center">
                      لم يتم تسجيل أي زيارة تحقق ميداني لهذه الملاحظة بعد. الحالة الحالية: {finding.statusAr}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* ========================================================================================= */}
        {/* SUBTAB 5: SEVERITY METHODOLOGY & ESCALATION MATRIX */}
        {/* ========================================================================================= */}
        <TabsContent value="severity_matrix" className="space-y-4">
          <div className="bg-card border border-border p-4 rounded-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-sm text-foreground">المنهجية الموحدة لتصنيف الخطورة ومصفوفة التصعيد المؤسسي</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                تحديد تعريفات المستويات، الحدود المالية، الجهة المصعد إليها، والمهلة الزمنية الإلزامية للمعالجة (SLA)
              </p>
            </div>
            <Badge className="bg-primary/10 text-primary border-primary/20 text-xs font-bold">
              معتمدة من لجنة المراجعة
            </Badge>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {severityConfigs.map((cfg) => {
              const countInLevel = findings.filter((f) => f.severity === cfg.level).length;
              return (
                <Card key={cfg.level} className="bg-card border-border shadow-xs">
                  <CardHeader className="p-4 border-b border-border/60 flex flex-row items-center justify-between">
                    <div className="flex items-center gap-2">
                      {getSeverityBadge(cfg.level)}
                      <span className="text-xs font-bold text-muted-foreground">({countInLevel} ملاحظات)</span>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        setEditingSeverityConfig({ ...cfg });
                        setIsSeverityConfigOpen(true);
                      }}
                      className="text-xs h-7 text-primary gap-1"
                    >
                      <Settings2 className="w-3.5 h-3.5" />
                      تعديل التعريف
                    </Button>
                  </CardHeader>
                  <CardContent className="p-4 space-y-3 text-xs">
                    <div>
                      <span className="font-bold text-foreground block mb-0.5">التعريف والمعايير الموضوعية:</span>
                      <p className="text-muted-foreground leading-relaxed">{cfg.definition}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2 pt-2 border-t border-border">
                      <div>
                        <span className="font-bold text-foreground block text-[11px]">الحد المالي للأثر:</span>
                        <span className="text-foreground font-mono text-[11px] font-semibold">{cfg.financialThresholdSAR}</span>
                      </div>
                      <div>
                        <span className="font-bold text-foreground block text-[11px]">المهلة القصوى للمعالجة (SLA):</span>
                        <span className="text-primary font-bold text-[11px]">{cfg.remediationSlaDays} يوماً تقويمياً</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-border">
                      <span className="font-bold text-foreground block text-[11px] mb-0.5">مسار التصعيد الإلزامي:</span>
                      <div className="p-2 rounded bg-muted/50 text-foreground font-medium text-[11px] border border-border">
                        {cfg.escalationTarget}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* ========================================================================================= */}
      {/* DIALOG 1: EDIT MANAGEMENT REPLY */}
      {/* ========================================================================================= */}
      <Dialog open={isEditingManagementReply} onOpenChange={setIsEditingManagementReply}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto text-right font-sans" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <Building2 className="w-5 h-5 text-warning" />
              تحديث رد الإدارة محل المراجعة والإجراء التصحيحي
            </DialogTitle>
            <CardDescription className="text-xs text-muted-foreground">
              الملاحظة: {selectedFinding?.findingNumber} - {selectedFinding?.title}
            </CardDescription>
          </DialogHeader>

          <div className="space-y-3 py-2 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="font-bold block mb-1">اسم المسؤول عن الرد *</label>
                <Input
                  value={editRespondentName}
                  onChange={(e) => setEditRespondentName(e.target.value)}
                  className="text-xs"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">موقف الإدارة من الملاحظة *</label>
                <Select
                  value={editAgreementStatus}
                  onValueChange={(v: "AGREED" | "PARTIALLY_AGREED" | "DISAGREED") => setEditAgreementStatus(v)}
                >
                  <SelectTrigger className="text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="AGREED">موافقة تامة مع الملاحظة والتوصية</SelectItem>
                    <SelectItem value="PARTIALLY_AGREED">موافقة جزئية مع مبررات تشغيلية</SelectItem>
                    <SelectItem value="DISAGREED">اعتراض وعدم اتفاق مهني (تصعيد للجنة)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div>
              <label className="font-bold block mb-1">توضيحات ورد الإدارة المفصل *</label>
              <Textarea
                value={editManagementComments}
                onChange={(e) => setEditManagementComments(e.target.value)}
                rows={3}
                className="text-xs"
              />
            </div>

            <div>
              <label className="font-bold block mb-1">خطة الإجراء التصحيحي المقترح (Action Plan) *</label>
              <Textarea
                value={editProposedAction}
                onChange={(e) => setEditProposedAction(e.target.value)}
                rows={3}
                className="text-xs"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="font-bold block mb-1">المسؤول عن التنفيذ (Action Owner) *</label>
                <Input
                  value={editActionOwner}
                  onChange={(e) => setEditActionOwner(e.target.value)}
                  className="text-xs"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">تاريخ التنفيذ المستهدف *</label>
                <Input
                  type="date"
                  value={editTargetDate}
                  onChange={(e) => setEditTargetDate(e.target.value)}
                  className="text-xs"
                />
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" size="sm" onClick={() => setIsEditingManagementReply(false)}>
              إلغاء
            </Button>
            <Button size="sm" className="bg-primary text-primary-foreground font-bold" onClick={handleSaveManagementReply}>
              اعتماد الرد في السجل المركزي
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========================================================================================= */}
      {/* DIALOG 2: RECORD VERIFICATION VISIT */}
      {/* ========================================================================================= */}
      <Dialog open={isVerificationOpen} onOpenChange={setIsVerificationOpen}>
        <DialogContent className="max-w-xl max-h-[85vh] overflow-y-auto text-right font-sans" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-primary" />
              توثيق نتائج التحقق الميداني وإعادة الاختبار
            </DialogTitle>
            <CardDescription className="text-xs text-muted-foreground">
              التحقق من إغلاق الملاحظة {selectedFinding?.findingNumber} ميدانياً
            </CardDescription>
          </DialogHeader>

          <div className="space-y-3 py-2 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="font-bold block mb-1">المراجع القائم بالتحقق *</label>
                <Input
                  value={vrVerifier}
                  onChange={(e) => setVrVerifier(e.target.value)}
                  className="text-xs"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">منهجية / أسلوب التحقق *</label>
                <Select
                  value={vrMethod}
                  onValueChange={(v: "Re-testing Sample" | "Inspection of System Logs" | "Interview & Observation") => setVrMethod(v)}
                >
                  <SelectTrigger className="text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Inspection of System Logs">فحص سجلات النظام وإعدادات الأمان</SelectItem>
                    <SelectItem value="Re-testing Sample">إعادة اختبار عينة جديدة من العمليات</SelectItem>
                    <SelectItem value="Interview & Observation">المقابلة والملاحظة الميدانية المباشرة</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="font-bold block mb-1">نتيجة التحقق الميداني *</label>
                <Select
                  value={vrStatus}
                  onValueChange={(v: "FULLY_RESOLVED" | "PARTIALLY_RESOLVED" | "INEFFECTIVE_ACTION" | "REOPENED") => setVrStatus(v)}
                >
                  <SelectTrigger className="text-xs">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="FULLY_RESOLVED">معالجة تامة ومستدامة (إغلاق الملاحظة)</SelectItem>
                    <SelectItem value="PARTIALLY_RESOLVED">معالجة جزئية مؤكدة (استمرار المتابعة)</SelectItem>
                    <SelectItem value="INEFFECTIVE_ACTION">إجراء غير فعال (إلزام الإدارة بخطة بديلة)</SelectItem>
                    <SelectItem value="REOPENED">إعادة فتح الملاحظة لعودة الانحراف</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="font-bold block mb-1">مرجع ورقة عمل المتابعة *</label>
                <Input
                  value={vrWorkingPaperRef}
                  onChange={(e) => setVrWorkingPaperRef(e.target.value)}
                  className="text-xs font-mono"
                />
              </div>
            </div>

            <div>
              <label className="font-bold block mb-1">ملاحظات ونتائج الفحص الميداني *</label>
              <Textarea
                value={vrNotes}
                onChange={(e) => setVrNotes(e.target.value)}
                placeholder="صف بالتفصيل ما تم فحصه وما إذا تم استيفاء التوصية الرقابية بشكل مستدام..."
                rows={3}
                className="text-xs"
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" size="sm" onClick={() => setIsVerificationOpen(false)}>
              إلغاء
            </Button>
            <Button size="sm" className="bg-primary text-primary-foreground font-bold" onClick={handleAddVerificationResult}>
              تسجيل نتيجة التحقق وإغلاق / تحديث الملاحظة
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========================================================================================= */}
      {/* DIALOG 3: ESCALATE PROFESSIONAL DISPUTE */}
      {/* ========================================================================================= */}
      <Dialog open={isDisputeOpen} onOpenChange={setIsDisputeOpen}>
        <DialogContent className="max-w-xl max-h-[85vh] overflow-y-auto text-right font-sans" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2 text-destructive">
              <Scale className="w-5 h-5 text-destructive" />
              توثيق خلاف مهني وتصعيده إلى لجنة المراجعة
            </DialogTitle>
            <CardDescription className="text-xs text-muted-foreground">
              توثيق الخلاف بشفافية مع الحفاظ المطلق على نتيجة المراجع وعدم تعديلها
            </CardDescription>
          </DialogHeader>

          <div className="space-y-3 py-2 text-xs">
            <div className="p-2.5 rounded bg-muted/40 border border-border">
              <span className="font-bold text-foreground block text-[11px]">الملاحظة موضوع الخلاف:</span>
              <p className="text-muted-foreground text-xs mt-0.5 font-medium">{selectedFinding?.title}</p>
            </div>

            <div>
              <label className="font-bold block mb-1">اعتراض ومبررات الإدارة محل المراجعة *</label>
              <Textarea
                value={disputeManagementObjection}
                onChange={(e) => setDisputeManagementObjection(e.target.value)}
                placeholder="اذكر بالتفصيل مبررات الإدارة التشغيلية أو التقنية لعدم الاتفاق مع الملاحظة..."
                rows={3}
                className="text-xs"
              />
            </div>

            <div>
              <label className="font-bold block mb-1">تقييم الرئيس التنفيذي للمراجعة الداخلية (CAE) *</label>
              <Textarea
                value={disputeCaeAssessment}
                onChange={(e) => setDisputeCaeAssessment(e.target.value)}
                placeholder="رأي رئيس المراجعة حول وجاهة الملاحظة وأدلتها الفنية الموثقة..."
                rows={2}
                className="text-xs"
              />
            </div>

            <div>
              <label className="font-bold block mb-1">مسودة قرار الفصل المقترح للجنة المراجعة</label>
              <Textarea
                value={disputeResolution}
                onChange={(e) => setDisputeResolution(e.target.value)}
                placeholder="التوصية المرفوعة للجنة المراجعة للفصل في الخلاف..."
                rows={2}
                className="text-xs"
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" size="sm" onClick={() => setIsDisputeOpen(false)}>
              إلغاء
            </Button>
            <Button size="sm" className="bg-destructive text-destructive-foreground font-bold hover:bg-destructive/90" onClick={handleEscalateDispute}>
              تأكيد وتصعيد الخلاف المهني رسمياً
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========================================================================================= */}
      {/* DIALOG 4: EDIT SEVERITY CONFIG */}
      {/* ========================================================================================= */}
      <Dialog open={isSeverityConfigOpen} onOpenChange={setIsSeverityConfigOpen}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto text-right font-sans" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <Settings2 className="w-5 h-5 text-primary" />
              تعديل معايير الخطورة ومصفوفة التصعيد
            </DialogTitle>
            <CardDescription className="text-xs text-muted-foreground">
              المستوى: {editingSeverityConfig?.labelAr}
            </CardDescription>
          </DialogHeader>

          {editingSeverityConfig && (
            <div className="space-y-3 py-2 text-xs">
              <div>
                <label className="font-bold block mb-1">تعريف المستوى والمعايير الموضوعية *</label>
                <Textarea
                  value={editingSeverityConfig.definition}
                  onChange={(e) =>
                    setEditingSeverityConfig({
                      ...editingSeverityConfig,
                      definition: e.target.value,
                    })
                  }
                  rows={3}
                  className="text-xs"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="font-bold block mb-1">الحد المالي للأثر *</label>
                  <Input
                    value={editingSeverityConfig.financialThresholdSAR}
                    onChange={(e) =>
                      setEditingSeverityConfig({
                        ...editingSeverityConfig,
                        financialThresholdSAR: e.target.value,
                      })
                    }
                    className="text-xs font-mono"
                  />
                </div>
                <div>
                  <label className="font-bold block mb-1">المهلة القصوى للمعالجة (أيام) *</label>
                  <Input
                    type="number"
                    value={editingSeverityConfig.remediationSlaDays}
                    onChange={(e) =>
                      setEditingSeverityConfig({
                        ...editingSeverityConfig,
                        remediationSlaDays: Number(e.target.value),
                      })
                    }
                    className="text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="font-bold block mb-1">الجهة المصعد إليها إلزامياً *</label>
                <Input
                  value={editingSeverityConfig.escalationTarget}
                  onChange={(e) =>
                    setEditingSeverityConfig({
                      ...editingSeverityConfig,
                      escalationTarget: e.target.value,
                    })
                  }
                  className="text-xs"
                />
              </div>
            </div>
          )}

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" size="sm" onClick={() => setIsSeverityConfigOpen(false)}>
              إلغاء
            </Button>
            <Button size="sm" className="bg-primary text-primary-foreground font-bold" onClick={handleSaveSeverityConfig}>
              حفظ التعديلات
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
