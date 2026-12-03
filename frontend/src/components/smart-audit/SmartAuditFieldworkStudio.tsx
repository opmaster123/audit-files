import React, { useState, useMemo } from "react";
import {
  FileText,
  Search,
  CheckCircle2,
  AlertTriangle,
  AlertOctagon,
  Sliders,
  Plus,
  Calculator,
  UserCheck,
  Building2,
  Clock,
  ExternalLink,
  ChevronDown,
  Lock,
  Unlock,
  ShieldAlert,
  ShieldCheck,
  FolderTree,
  Scale,
  RefreshCw,
  Printer,
  Eye,
  Check,
  X,
  FileCheck2,
  Filter,
  Layers,
  MessageSquare,
  HelpCircle,
  FileSearch,
  Database,
  ArrowRight,
  History,
  LockIcon
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";

import {
  Engagement,
  WorkingPaper,
  Finding5C,
  FieldworkTestProcedure,
  FieldworkEvidenceItem,
  ScopeLimitationRecord,
  ThreeStageEvidenceStatus,
  EvidenceSourceType,
  EvidenceReliability,
  CoachingNoteItem,
  TestSampleItem,
} from "./smart-audit-types";

import {
  INITIAL_FIELDWORK_TEST_PROCEDURES,
  INITIAL_FIELDWORK_EVIDENCE_ITEMS,
  INITIAL_SCOPE_LIMITATIONS,
} from "./smart-audit-fieldwork-testing-mock-data";

interface SmartAuditFieldworkStudioProps {
  engagements: Engagement[];
  workingPapers: WorkingPaper[];
  onAddWorkingPaper: (newWp: WorkingPaper) => void;
  onSignOffWorkingPaper: (wpId: string, reviewerName: string) => void;
  onAddFinding: (newFinding: Finding5C) => void;
}

export default function SmartAuditFieldworkStudio({
  engagements,
  workingPapers,
  onAddWorkingPaper,
  onSignOffWorkingPaper,
  onAddFinding,
}: SmartAuditFieldworkStudioProps) {
  const [selectedEngId, setSelectedEngId] = useState<string>(engagements[0]?.id || "eng-2026-01");
  const [activeTab, setActiveTab] = useState<string>("test-procedures");

  // Fieldwork Test Procedures State
  const [testProcedures, setTestProcedures] = useState<FieldworkTestProcedure[]>(
    INITIAL_FIELDWORK_TEST_PROCEDURES
  );
  const [selectedProcId, setSelectedProcId] = useState<string>(
    INITIAL_FIELDWORK_TEST_PROCEDURES[0]?.id || "test-proc-01"
  );

  // Evidence Items State (with 3-stage lifecycle)
  const [evidenceItems, setEvidenceItems] = useState<FieldworkEvidenceItem[]>(
    INITIAL_FIELDWORK_EVIDENCE_ITEMS
  );

  // Scope Limitations State
  const [scopeLimitations, setScopeLimitations] = useState<ScopeLimitationRecord[]>(
    INITIAL_SCOPE_LIMITATIONS
  );

  // Modals & Forms
  const [isNewTestModalOpen, setIsNewTestModalOpen] = useState<boolean>(false);
  const [isUploadEvidenceModalOpen, setIsUploadEvidenceModalOpen] = useState<boolean>(false);
  const [isNewScopeLimitModalOpen, setIsNewScopeLimitModalOpen] = useState<boolean>(false);
  const [isExpandSampleModalOpen, setIsExpandSampleModalOpen] = useState<boolean>(false);
  const [isAddCoachingNoteModalOpen, setIsAddCoachingNoteModalOpen] = useState<boolean>(false);
  const [isNewFindingModalOpen, setIsNewFindingModalOpen] = useState<boolean>(false);

  // Sampling Calculator State (Attribute Sampling AICPA/IIA Model)
  const [calcPopulation, setCalcPopulation] = useState<number>(1420);
  const [calcConfidence, setCalcConfidence] = useState<"90" | "95" | "99">("95");
  const [calcTolerableRate, setCalcTolerableRate] = useState<number>(5); // 5%
  const [calcExpectedRate, setCalcExpectedRate] = useState<number>(1);  // 1%

  // Recommended Sample Calculation Logic
  const calculateSampleSize = () => {
    const factor = calcConfidence === "99" ? 4.6 : calcConfidence === "95" ? 3.0 : 2.3;
    const rawSize = Math.round((factor / (calcTolerableRate / 100)) * (1 + (calcExpectedRate / 100)));
    const corrected = Math.min(calcPopulation, Math.round(rawSize / (1 + rawSize / calcPopulation)));
    return Math.max(25, corrected);
  };
  const computedSampleSize = calculateSampleSize();

  // Active Engagement & Procedure
  const activeEngagement = engagements.find((e) => e.id === selectedEngId) || engagements[0];
  const activeProcedure = useMemo(() => {
    return testProcedures.find((p) => p.id === selectedProcId) || testProcedures[0];
  }, [testProcedures, selectedProcId]);

  // Evidence Search & Filter
  const [evidenceSearch, setEvidenceSearch] = useState<string>("");
  const [evidenceStageFilter, setEvidenceStageFilter] = useState<string>("ALL");
  const [evidenceReliabilityFilter, setEvidenceReliabilityFilter] = useState<string>("ALL");

  // New Evidence Form State
  const [newEvFileName, setNewEvFileName] = useState<string>("");
  const [newEvFileType, setNewEvFileType] = useState<string>("PDF / System Report");
  const [newEvSourceType, setNewEvSourceType] = useState<EvidenceSourceType>("DIRECT_SYSTEM_LOG");
  const [newEvReliability, setNewEvReliability] = useState<EvidenceReliability>("HIGH");
  const [newEvCollectorName, setNewEvCollectorName] = useState<string>("أ. عبد الله الشمري");
  const [newEvSourceDetails, setNewEvSourceDetails] = useState<string>("");
  const [newEvSupportedConclusion, setNewEvSupportedConclusion] = useState<string>("");
  const [newEvReviewNotes, setNewEvReviewNotes] = useState<string>("");

  // New Scope Limitation Form State
  const [newLimTitle, setNewLimTitle] = useState<string>("");
  const [newLimRequestedInfo, setNewLimRequestedInfo] = useState<string>("");
  const [newLimTargetDept, setNewLimTargetDept] = useState<string>("");
  const [newLimContact, setNewLimContact] = useState<string>("");
  const [newLimStatus, setNewLimStatus] = useState<ScopeLimitationRecord["status"]>("UNAVAILABLE");
  const [newLimJustification, setNewLimJustification] = useState<string>("");
  const [newLimImpact, setNewLimImpact] = useState<ScopeLimitationRecord["impactOnAuditOpinion"]>("Material Scope Limitation (Qualified / Disclaimer)");
  const [newLimCompensating, setNewLimCompensating] = useState<string>("");
  const [newLimEscalate, setNewLimEscalate] = useState<boolean>(true);

  // Coaching Note Form State
  const [newCoachingText, setNewCoachingText] = useState<string>("");

  // New 5 C's Finding Form State
  const [fndTitle, setFndTitle] = useState<string>("");
  const [fndCriteria, setFndCriteria] = useState<string>("");
  const [fndCondition, setFndCondition] = useState<string>("");
  const [fndCause, setFndCause] = useState<string>("");
  const [fndConsequence, setFndConsequence] = useState<string>("");
  const [fndAction, setFndAction] = useState<string>("");
  const [fndSeverity, setFndSeverity] = useState<Finding5C["severity"]>("High");
  const [fndExposure, setFndExposure] = useState<number>(14200);
  const [fndOwner, setFndOwner] = useState<string>("مدير المشتريات والمالية");
  const [fndDept, setFndDept] = useState<string>("المشتريات");
  const [fndDate, setFndDate] = useState<string>("2026-05-15");

  // Metrics
  const metrics = useMemo(() => {
    const totalTests = testProcedures.length;
    const totalEvidence = evidenceItems.length;
    const acceptedEvidence = evidenceItems.filter((e) => e.stage === "ACCEPTED").length;
    const reviewedEvidence = evidenceItems.filter((e) => e.stage === "REVIEWED").length;
    const receivedEvidence = evidenceItems.filter((e) => e.stage === "RECEIVED").length;
    const lockedEvidence = evidenceItems.filter((e) => e.isLocked).length;

    let totalExceptions = 0;
    testProcedures.forEach((p) => {
      totalExceptions += p.exceptionsCount;
    });

    const activeLimitations = scopeLimitations.filter((l) => l.status !== "RESOLVED").length;

    return {
      totalTests,
      totalEvidence,
      acceptedEvidence,
      reviewedEvidence,
      receivedEvidence,
      lockedEvidence,
      totalExceptions,
      activeLimitations,
    };
  }, [testProcedures, evidenceItems, scopeLimitations]);

  // Filtered Evidence Items
  const filteredEvidence = useMemo(() => {
    return evidenceItems.filter((e) => {
      const matchSearch =
        e.fileName.toLowerCase().includes(evidenceSearch.toLowerCase()) ||
        e.refNo.toLowerCase().includes(evidenceSearch.toLowerCase()) ||
        e.collectorName.toLowerCase().includes(evidenceSearch.toLowerCase()) ||
        e.supportedConclusion.toLowerCase().includes(evidenceSearch.toLowerCase());

      const matchStage = evidenceStageFilter === "ALL" || e.stage === evidenceStageFilter;
      const matchReliability = evidenceReliabilityFilter === "ALL" || e.reliability === evidenceReliabilityFilter;

      return matchSearch && matchStage && matchReliability;
    });
  }, [evidenceItems, evidenceSearch, evidenceStageFilter, evidenceReliabilityFilter]);

  // Handlers
  const handleStageTransition = (evidenceId: string, nextStage: ThreeStageEvidenceStatus) => {
    setEvidenceItems((prev) =>
      prev.map((e) => {
        if (e.id !== evidenceId) return e;
        const stageAr =
          nextStage === "ACCEPTED"
            ? "دليل تم قبوله لدعم الاستنتاج"
            : nextStage === "REVIEWED"
            ? "دليل تمت مراجعته والتحقق منه"
            : "دليل تم استلامه فقط";

        return {
          ...e,
          stage: nextStage,
          stageAr,
          isLocked: nextStage === "ACCEPTED",
          lockReason:
            nextStage === "ACCEPTED"
              ? "دليل معتمد يدعم استنتاج المراجعة؛ محمي من الحذف والتعديل."
              : undefined,
        };
      })
    );
  };

  const handleAttemptDeleteEvidence = (item: FieldworkEvidenceItem) => {
    if (item.isLocked) {
      alert(
        `⛔ إجراء محظور رقابياً!\n\nالدليل [${item.refNo}] مقفل ومعتمد لدعم استنتاج مهني.\n\nوفق المعيار الدولي IIA 2330، يُمنع حذف الأدلة المعتمدة لمنع العبث بمسار التدقيق (Audit Trail)، ولا يمكن إلغاء القفل إلا بمسار استثنائي كتابي مصرح به من الرئيس التنفيذي للمراجعة (CAE).`
      );
      return;
    }

    if (confirm(`هل أنت متأكد من رغبتك في حذف مسودة الدليل [${item.refNo}]؟`)) {
      setEvidenceItems((prev) => prev.filter((e) => e.id !== item.id));
    }
  };

  const handleUploadEvidenceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvFileName.trim()) return;

    const newEvidence: FieldworkEvidenceItem = {
      id: `evid-${Date.now()}`,
      refNo: `EVID-2026-0${Math.floor(10 + Math.random() * 90)}`,
      testProcedureRef: activeProcedure.refNo,
      fileName: newEvFileName,
      fileType: newEvFileType,
      fileSizeBytes: Math.floor(200000 + Math.random() * 3000000),
      stage: "RECEIVED",
      stageAr: "دليل تم استلامه فقط (قيد التدقيق والتحقق)",
      sourceType: newEvSourceType,
      sourceTypeAr:
        newEvSourceType === "DIRECT_SYSTEM_LOG"
          ? "سجل مباشر من النظام"
          : newEvSourceType === "EXTERNAL_THIRD_PARTY"
          ? "تأكيد من طرف ثالث خارجي"
          : newEvSourceType === "MANAGEMENT_PROVIDED"
          ? "مستند مقدم من الإدارة"
          : newEvSourceType === "INDEPENDENT_CALCULATION"
          ? "احتساب مستقل للمراجع"
          : "معاينة وجرد مادي",
      reliability: newEvReliability,
      reliabilityAr:
        newEvReliability === "HIGH"
          ? "موثوقية عالية جداً"
          : newEvReliability === "MEDIUM"
          ? "موثوقية متوسطة"
          : "موثوقية منخفضة / غير مؤيد",
      collectorName: newEvCollectorName,
      collectorRole: "Internal Auditor",
      collectedDate: new Date().toISOString().split("T")[0],
      sourceDetails: newEvSourceDetails || "تم استلام الملف وإدخاله إلى خزينة الفحص الميداني.",
      sha256Hash: `hash-${Math.random().toString(36).substring(2)}${Date.now()}`,
      isLocked: false,
      supportedConclusion: newEvSupportedConclusion || "قيد فحص ومطابقة محتويات الدليل.",
      reviewNotes: newEvReviewNotes || "تم الرفع حديثاً؛ بانتظار إجراءات التحقق والتوثيق المتقاطع.",
      corroborationSteps: "المطابقة المباشرة مع سجلات اليومية وقواعد البيانات.",
    };

    setEvidenceItems((prev) => [newEvidence, ...prev]);
    setIsUploadEvidenceModalOpen(false);
    setNewEvFileName("");
    setNewEvSourceDetails("");
    setNewEvSupportedConclusion("");
    setNewEvReviewNotes("");
  };

  const handleAddScopeLimitSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newLimTitle.trim()) return;

    const newLim: ScopeLimitationRecord = {
      id: `lim-${Date.now()}`,
      refNo: `LIM-2026-0${Math.floor(10 + Math.random() * 90)}`,
      engagementId: activeEngagement.id,
      title: newLimTitle,
      requestedInformation: newLimRequestedInfo,
      targetDepartment: newLimTargetDept || "الإدارة المعنية",
      responsibleContact: newLimContact || "مدير الإدارة",
      requestDate: new Date().toISOString().split("T")[0],
      status: newLimStatus,
      statusAr:
        newLimStatus === "UNAVAILABLE"
          ? "معلومات غير متوفرة"
          : newLimStatus === "RESTRICTED_ACCESS"
          ? "تقييد وصول / رفض تزويد"
          : newLimStatus === "DELAYED"
          ? "تأخر غير مبرر"
          : "تمت المعالجة",
      managementJustification: newLimJustification,
      impactOnAuditOpinion: newLimImpact,
      impactOnAuditOpinionAr:
        newLimImpact === "Material Scope Limitation (Qualified / Disclaimer)"
          ? "قيد جوهري على نطاق المراجعة"
          : newLimImpact === "Compensating Procedures Applied"
          ? "إجراءات تعويضية بديلة"
          : "اختبار غير حاسم",
      compensatingProcedures: newLimCompensating || "تطبيق إجراءات تحليلية بديلة",
      escalatedToAuditCommittee: newLimEscalate,
      loggedBy: "أ. عبد الله الشمري (رئيس الفريق الميداني)",
    };

    setScopeLimitations((prev) => [newLim, ...prev]);
    setIsNewScopeLimitModalOpen(false);
    setNewLimTitle("");
    setNewLimRequestedInfo("");
    setNewLimJustification("");
    setNewLimCompensating("");
  };

  const handleAddCoachingNoteSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCoachingText.trim()) return;

    const newNote: CoachingNoteItem = {
      id: `cn-${Date.now()}`,
      author: "أ. محمد السالم (مشرف المراجعة)",
      authorRole: "Audit Supervisor",
      date: new Date().toISOString().split("T")[0],
      note: newCoachingText,
      isResolved: false,
    };

    setTestProcedures((prev) =>
      prev.map((p) => {
        if (p.id !== activeProcedure.id) return p;
        return {
          ...p,
          supervisorReview: {
            ...p.supervisorReview,
            status: "Coaching Notes Issued",
            statusAr: "ملاحظات إرشادية وتدقيق من المشرف",
            coachingNotes: [newNote, ...p.supervisorReview.coachingNotes],
          },
        };
      })
    );

    setIsAddCoachingNoteModalOpen(false);
    setNewCoachingText("");
  };

  const handleSignOffProcedure = () => {
    setTestProcedures((prev) =>
      prev.map((p) => {
        if (p.id !== activeProcedure.id) return p;
        return {
          ...p,
          supervisorReview: {
            ...p.supervisorReview,
            status: "Approved & Locked",
            statusAr: "معتمد ومقفل رسمياً",
            reviewedBy: "أ. محمد السالم (مشرف المراجعة)",
            reviewDate: new Date().toISOString().split("T")[0],
          },
          changeHistory: [
            {
              timestamp: new Date().toISOString().replace("T", " ").substring(0, 16),
              author: "أ. محمد السالم",
              action: "SUPERVISOR_SIGN_OFF",
              details: "اعتماد ورقة العمل بعد التحقق من كفاية وملاءمة الأدلة وحل كافة ملاحظات المشرف.",
            },
            ...p.changeHistory,
          ],
        };
      })
    );
  };

  const handleCreateFindingFromTest = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fndTitle.trim() || !fndCriteria.trim() || !fndCondition.trim()) return;

    const newFinding: Finding5C = {
      id: `fnd-${Date.now()}`,
      refNo: `F-2026-0${Math.floor(Math.random() * 90) + 10}`,
      engagementId: activeEngagement.id,
      engagementTitle: activeEngagement.title,
      title: fndTitle,
      criteria: fndCriteria,
      condition: fndCondition,
      cause: fndCause,
      consequence: fndConsequence,
      correctiveAction: fndAction,
      severity: fndSeverity,
      financialExposureSR: fndExposure,
      actionOwner: fndOwner,
      actionOwnerDepartment: fndDept,
      targetDate: fndDate,
      managementResponse: "تمت مناقشة الملاحظة الميدانية مع الإدارة التنفيذية، وجارٍ اعتماد الخطة التصحيحية.",
      status: "In Progress",
      agingDays: 0,
      verifiedByAudit: false,
      assignedAuditor: "أ. عبد الله الشمري",
      dueDate: fndDate,
      evidenceRef: activeProcedure.sampleItems[0]?.linkedEvidenceRef || "EVID-2026-001",
    };

    onAddFinding(newFinding);
    setIsNewFindingModalOpen(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HEADER & TOP BANNER WITH SKEPTICISM PRINCIPLE */}
      {/* ========================================================================= */}
      <div className="p-6 md:p-8 rounded-2xl border border-border bg-card shadow-xs space-y-6">
        
        {/* Top Badges & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="px-3.5 py-1 text-xs font-bold rounded-full border-primary/30 bg-primary/5 text-primary flex items-center gap-1.5">
              <FileSearch className="w-3.5 h-3.5" />
              مساحة عمل تنفيذ الاختبارات الميدانية وجمع وتوثيق الأدلة (Fieldwork Testing & Evidence Workspace)
            </Badge>
            <Badge variant="secondary" className="text-2xs font-mono hidden sm:inline-flex">
              IIA Standards 2300, 2310, 2320, 2330
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={() => setIsUploadEvidenceModalOpen(true)}
              size="sm"
              className="gap-2 text-xs bg-primary text-primary-foreground font-bold shadow-xs h-9"
            >
              <Plus className="w-3.5 h-3.5" />
              رفع وتوثيق دليل جديد
            </Button>
            <Button
              onClick={() => setIsNewScopeLimitModalOpen(true)}
              size="sm"
              variant="outline"
              className="gap-2 text-xs border-destructive/30 text-destructive hover:bg-destructive/10 font-bold h-9"
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              تسجيل قيد نطاق / نقص بيانات
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              className="gap-1.5 text-xs border-border hover:bg-muted font-medium h-9"
            >
              <Printer className="w-3.5 h-3.5 text-muted-foreground" />
              تصدير ملف العمل
            </Button>
          </div>
        </div>

        {/* Professional Skepticism Golden Rule Alert */}
        <div className="p-4 rounded-xl border border-warning/40 bg-warning/5 flex items-start gap-3 text-xs leading-relaxed">
          <div className="p-2 rounded-lg bg-warning/20 text-warning flex-shrink-0 mt-0.5">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <strong className="text-warning block text-xs font-bold mb-0.5">
              المبدأ المهني الحاكم لجمع الأدلة (Professional Skepticism):
            </strong>
            <p className="text-foreground/90 font-medium">
              «لا تفترض أن مجرد رفع مستند يثبت صحة محتواه أو كفايته المهنية؛ يجب على المراجع التحقق المستقل من مصدر الدليل، والتمييز الصارم بين <span className="underline font-bold text-primary">دليل تم استلامه</span>، و<span className="underline font-bold text-info">دليل تمت مراجعته والتحقق منه</span>، و<span className="underline font-bold text-success">دليل تم قبوله</span> لدعم استنتاج محدد وفق المعيار الدولي 2310».
            </p>
          </div>
        </div>

        {/* Engagement Selector & Quick Details */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2 border-t border-border">
          <div className="space-y-1.5 max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md border border-primary/20">
                {activeEngagement.code}
              </span>
              <span className="text-xs text-muted-foreground font-medium">
                المسؤول: {activeEngagement.leadAuditor} • الساعات المعتمدة: {activeEngagement.budgetHours} س
              </span>
              <Badge variant="outline" className="text-2xs border-primary/40 text-primary bg-primary/10 font-bold">
                المرحلة: {activeEngagement.phaseAr}
              </Badge>
            </div>
            <h2 className="text-xl md:text-2xl font-black text-foreground">
              {activeEngagement.title}
            </h2>
            <p className="text-xs text-muted-foreground">
              الوحدة المفحوصة: <strong className="text-foreground">{activeEngagement.entityName}</strong>
            </p>
          </div>

          {/* Engagement Selector */}
          <div className="flex-shrink-0 w-full sm:w-72 space-y-1">
            <label className="text-2xs font-bold text-muted-foreground block">
              اختيار مهمة المراجعة النشطة:
            </label>
            <select
              value={selectedEngId}
              onChange={(e) => setSelectedEngId(e.target.value)}
              className="w-full text-xs h-10 rounded-xl border border-input bg-background px-3 font-semibold text-foreground focus:ring-2 focus:ring-primary/20"
            >
              {engagements.map((eng) => (
                <option key={eng.id} value={eng.id}>
                  {eng.code} – {eng.title}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          
          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">إجراءات الاختبار المصممة</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-foreground">{metrics.totalTests}</span>
              <span className="text-2xs font-semibold text-primary">إجراء</span>
            </div>
            <Progress value={100} className="h-1 bg-muted" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">الأدلة المقبولة رسمياً</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-success">{metrics.acceptedEvidence}</span>
              <Badge variant="outline" className="text-3xs font-bold border-success/30 text-success bg-success/10">Accepted</Badge>
            </div>
            <Progress value={(metrics.acceptedEvidence / (metrics.totalEvidence || 1)) * 100} className="h-1" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">الأدلة قيد التحقق والتدقيق</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-info">{metrics.reviewedEvidence}</span>
              <span className="text-2xs text-muted-foreground">Reviewed</span>
            </div>
            <Progress value={(metrics.reviewedEvidence / (metrics.totalEvidence || 1)) * 100} className="h-1" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">أدلة مستلمة فقط (غير مؤيدة)</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-warning">{metrics.receivedEvidence}</span>
              <Badge variant="outline" className="text-3xs font-bold border-warning/30 text-warning bg-warning/10">Received</Badge>
            </div>
            <Progress value={(metrics.receivedEvidence / (metrics.totalEvidence || 1)) * 100} className="h-1" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">الانحرافات المكتشفة</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-destructive">{metrics.totalExceptions}</span>
              <span className="text-2xs font-bold text-destructive">Exceptions</span>
            </div>
            <Progress value={metrics.totalExceptions > 0 ? 100 : 0} className="h-1" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">قيود النطاق النشطة</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-destructive">{metrics.activeLimitations}</span>
              <Badge variant="outline" className="text-3xs font-bold border-destructive/30 text-destructive bg-destructive/10">Limits</Badge>
            </div>
            <Progress value={metrics.activeLimitations > 0 ? 100 : 0} className="h-1" />
          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* 2. SUB-TABS NAVIGATION */}
      {/* ========================================================================= */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full space-y-6">
        
        <TabsList className="w-full justify-start h-12 bg-muted/30 p-1 rounded-xl border border-border gap-1 overflow-x-auto no-scrollbar">
          
          <TabsTrigger
            value="test-procedures"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <FileText className="w-3.5 h-3.5 text-primary" />
            إجراءات الاختبار الميداني وأوراق العمل ({testProcedures.length})
          </TabsTrigger>

          <TabsTrigger
            value="evidence-vault"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <Lock className="w-3.5 h-3.5 text-primary" />
            خزينة الأدلة ثلاثية المراحل وسلسلة العهدة ({evidenceItems.length})
          </TabsTrigger>

          <TabsTrigger
            value="sampling-calculator"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <Calculator className="w-3.5 h-3.5 text-primary" />
            حاسبة العينات الإحصائية المعتمدة (AICPA / IIA)
          </TabsTrigger>

          <TabsTrigger
            value="scope-limitations"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-destructive" />
            سجل قيود النطاق ونقص المعلومات ({scopeLimitations.length})
          </TabsTrigger>

          <TabsTrigger
            value="findings-summary"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <FileCheck2 className="w-3.5 h-3.5 text-primary" />
            الملاحظات الخماسية 5C المرتبطة
          </TabsTrigger>

        </TabsList>

        {/* ======================================================================= */}
        {/* TAB 1: FIELDWORK TEST PROCEDURES & WORKPAPERS */}
        {/* ======================================================================= */}
        <TabsContent value="test-procedures" className="space-y-6">
          
          {/* Procedure Selector & Details */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            
            {/* Left/Sidebar: Procedures List */}
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-border">
                <span className="text-xs font-bold text-foreground">قائمة إجراءات الاختبار:</span>
                <span className="text-2xs font-mono text-muted-foreground">{testProcedures.length} إجراءات</span>
              </div>

              <div className="space-y-2">
                {testProcedures.map((proc) => {
                  const isSelected = proc.id === selectedProcId;
                  const hasExceptions = proc.exceptionsCount > 0;
                  return (
                    <div
                      key={proc.id}
                      onClick={() => setSelectedProcId(proc.id)}
                      className={`p-4 rounded-xl border cursor-pointer transition-all space-y-2 ${
                        isSelected
                          ? "border-primary bg-primary/10 shadow-xs ring-1 ring-primary/30"
                          : "border-border bg-card hover:bg-muted/40"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-2xs font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded-md">
                          {proc.refNo}
                        </span>
                        <Badge
                          variant="outline"
                          className={`text-3xs font-bold ${
                            proc.testResultStatus === "Passed - No Exceptions"
                              ? "border-success/30 text-success bg-success/10"
                              : "border-destructive/30 text-destructive bg-destructive/10"
                          }`}
                        >
                          {hasExceptions ? `${proc.exceptionsCount} انحرافات` : "مطابق"}
                        </Badge>
                      </div>

                      <h4 className="text-xs font-bold text-foreground line-clamp-2">
                        {proc.title}
                      </h4>

                      <div className="flex items-center justify-between text-3xs text-muted-foreground pt-1 border-t border-border/50">
                        <span>العينة: {proc.sampleSize} مفردة</span>
                        <span className="font-mono">{proc.supervisorReview.statusAr}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right/Main: Active Procedure Detailed Workspace */}
            <div className="lg:col-span-8 space-y-6">
              
              <Card className="border-border shadow-xs overflow-hidden">
                <CardHeader className="bg-muted/20 border-b border-border p-6 space-y-3">
                  
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                        {activeProcedure.refNo}
                      </span>
                      <span className="text-xs font-mono text-muted-foreground">
                        ورقة العمل: {activeProcedure.workpaperRef}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs font-bold">
                        {activeProcedure.natureOfTestAr}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-xs font-bold ${
                          activeProcedure.supervisorReview.status === "Approved & Locked"
                            ? "border-success/40 text-success bg-success/10"
                            : "border-warning/40 text-warning bg-warning/10"
                        }`}
                      >
                        {activeProcedure.supervisorReview.statusAr}
                      </Badge>
                    </div>
                  </div>

                  <CardTitle className="text-lg md:text-xl font-black text-foreground">
                    {activeProcedure.title}
                  </CardTitle>
                  <CardDescription className="text-xs text-muted-foreground leading-relaxed">
                    🎯 <strong className="text-foreground">الهدف من الاختبار:</strong> {activeProcedure.objective}
                  </CardDescription>

                  {/* Population & Sampling Spec Cards */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5 pt-2">
                    <div className="p-3 rounded-xl border border-border bg-background">
                      <span className="text-3xs text-muted-foreground block">مجتمع الفحص (Population)</span>
                      <strong className="text-xs font-black text-foreground font-mono">
                        {activeProcedure.populationSize.toLocaleString()} مفردة
                      </strong>
                      <span className="text-3xs text-muted-foreground block line-clamp-1">
                        {activeProcedure.populationTotalValueSAR > 0 ? `${(activeProcedure.populationTotalValueSAR / 1000000).toFixed(1)} مليون ر.س` : "كامل السجلات"}
                      </span>
                    </div>

                    <div className="p-3 rounded-xl border border-border bg-background">
                      <span className="text-3xs text-muted-foreground block">أسلوب المعاينة</span>
                      <strong className="text-xs font-bold text-foreground block line-clamp-1">
                        {activeProcedure.samplingMethodAr}
                      </strong>
                      <span className="text-3xs text-primary font-mono block">ثقة {activeProcedure.samplingConfidence}%</span>
                    </div>

                    <div className="p-3 rounded-xl border border-border bg-background">
                      <span className="text-3xs text-muted-foreground block">حجم العينة المفحوصة</span>
                      <strong className="text-sm font-black text-primary font-mono block">
                        {activeProcedure.sampleSize} مفردة
                      </strong>
                      <span className="text-3xs text-muted-foreground block">خطأ مسموح {activeProcedure.tolerableRate}%</span>
                    </div>

                    <div className="p-3 rounded-xl border border-border bg-background">
                      <span className="text-3xs text-muted-foreground block">الفاحص وتاريخ الإنجاز</span>
                      <strong className="text-xs font-bold text-foreground block line-clamp-1">
                        {activeProcedure.testedBy}
                      </strong>
                      <span className="text-3xs text-muted-foreground font-mono block">{activeProcedure.testedDate}</span>
                    </div>
                  </div>

                </CardHeader>

                <CardContent className="p-6 space-y-6">
                  
                  {/* Sample Items & Attribute Testing Table */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-xs font-bold text-foreground flex items-center gap-1.5">
                        <Sliders className="w-3.5 h-3.5 text-primary" />
                        سجل فحص مفردات العينة والتحقق من السمات الرقابية (Sample Attribute Testing):
                      </h4>
                      <Badge variant="outline" className="text-3xs font-mono">
                        {activeProcedure.sampleItems.length} مفردات مسجلة
                      </Badge>
                    </div>

                    <div className="rounded-xl border border-border overflow-hidden">
                      <table className="w-full text-xs border-collapse">
                        <thead>
                          <tr className="bg-muted/40 border-b border-border text-muted-foreground font-bold text-right">
                            <th className="p-3">#</th>
                            <th className="p-3">مرجع المعاملة</th>
                            <th className="p-3 text-center">التاريخ</th>
                            <th className="p-3 text-center">المبلغ</th>
                            <th className="p-3">السمات الرقابية المفحوصة</th>
                            <th className="p-3 text-center">النتيجة</th>
                            <th className="p-3 text-center">الدليل المرتبط</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                          {activeProcedure.sampleItems.map((smp) => (
                            <tr key={smp.id} className="hover:bg-muted/20 transition-colors">
                              <td className="p-3 font-mono text-2xs">{smp.itemIndex}</td>
                              <td className="p-3 font-bold text-foreground">{smp.transactionRef}</td>
                              <td className="p-3 text-center font-mono text-2xs text-muted-foreground">{smp.transactionDate}</td>
                              <td className="p-3 text-center font-mono font-bold text-foreground">
                                {smp.amountSAR > 0 ? `${smp.amountSAR.toLocaleString()} ر.س` : "—"}
                              </td>
                              <td className="p-3">
                                <div className="space-y-1">
                                  {smp.attributesChecked.map((attr, aIdx) => (
                                    <div key={aIdx} className="flex items-center gap-1.5 text-3xs">
                                      {attr.passed ? (
                                        <Check className="w-3 h-3 text-success flex-shrink-0" />
                                      ) : (
                                        <X className="w-3 h-3 text-destructive flex-shrink-0" />
                                      )}
                                      <span className={attr.passed ? "text-foreground" : "text-destructive font-bold"}>
                                        {attr.name}
                                      </span>
                                    </div>
                                  ))}
                                  {smp.hasException && (
                                    <div className="mt-1.5 p-2 rounded-md bg-destructive/10 border border-destructive/20 text-3xs text-destructive font-medium leading-relaxed">
                                      ⚠️ {smp.exceptionNote}
                                    </div>
                                  )}
                                </div>
                              </td>
                              <td className="p-3 text-center">
                                <Badge
                                  variant="outline"
                                  className={`text-3xs font-bold ${
                                    smp.hasException
                                      ? "border-destructive/30 text-destructive bg-destructive/10"
                                      : "border-success/30 text-success bg-success/10"
                                  }`}
                                >
                                  {smp.hasException ? "انحراف" : "سليم"}
                                </Badge>
                              </td>
                              <td className="p-3 text-center">
                                {smp.linkedEvidenceRef ? (
                                  <span className="font-mono text-3xs text-primary font-bold hover:underline cursor-pointer">
                                    {smp.linkedEvidenceRef}
                                  </span>
                                ) : (
                                  <span className="text-3xs text-muted-foreground">—</span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* Test Conclusion Box */}
                  <div className={`p-4 rounded-xl border text-xs leading-relaxed space-y-1 ${
                    activeProcedure.exceptionsCount > 0
                      ? "border-destructive/30 bg-destructive/5 text-foreground"
                      : "border-success/30 bg-success/5 text-foreground"
                  }`}>
                    <div className="flex items-center justify-between">
                      <strong className="font-bold flex items-center gap-1.5">
                        <FileCheck2 className="w-4 h-4 text-primary" />
                        خلاصة استنتاج الاختبار الميداني:
                      </strong>
                      <span className="text-2xs font-mono text-muted-foreground">
                        {activeProcedure.testResultStatusAr}
                      </span>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">
                      {activeProcedure.conclusionNarrative}
                    </p>
                  </div>

                  {/* Actions Bar for Active Procedure */}
                  <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
                    <div className="flex items-center gap-2">
                      <Button
                        onClick={() => {
                          setFndTitle(`ملاحظة ناتجة عن فحص ورقة العمل: ${activeProcedure.refNo}`);
                          setFndCriteria(`السياسة المعتمدة وضوابط: ${activeProcedure.title}`);
                          setFndCondition(`أظهر فحص العينة المكونة من ${activeProcedure.sampleSize} مفردة وجود ${activeProcedure.exceptionsCount} حالات انحراف جوهرية.`);
                          setIsNewFindingModalOpen(true);
                        }}
                        size="sm"
                        className="gap-2 text-xs bg-destructive text-destructive-foreground font-bold shadow-xs h-9"
                      >
                        <AlertOctagon className="w-3.5 h-3.5" />
                        صياغة ملاحظة خماسية (5C Finding)
                      </Button>

                      <Button
                        onClick={() => setIsExpandSampleModalOpen(true)}
                        size="sm"
                        variant="outline"
                        className="gap-1.5 text-xs border-border h-9"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-muted-foreground" />
                        توسيع العينة / إعادة الاختبار
                      </Button>
                    </div>

                    <div className="flex items-center gap-2">
                      <Button
                        onClick={() => setIsAddCoachingNoteModalOpen(true)}
                        size="sm"
                        variant="outline"
                        className="gap-1.5 text-xs border-border h-9"
                      >
                        <MessageSquare className="w-3.5 h-3.5 text-muted-foreground" />
                        إضافة ملاحظة إشرافية (Coaching Note)
                      </Button>

                      {activeProcedure.supervisorReview.status !== "Approved & Locked" && (
                        <Button
                          onClick={handleSignOffProcedure}
                          size="sm"
                          className="gap-2 text-xs bg-success text-success-foreground font-bold h-9 shadow-xs"
                        >
                          <Lock className="w-3.5 h-3.5" />
                          اعتماد المشرف وقفل ورقة العمل
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Supervisor Coaching Notes & Audit Trail Section */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-border">
                    
                    {/* Coaching Notes */}
                    <div className="p-4 rounded-xl border border-border bg-muted/20 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                          <UserCheck className="w-4 h-4 text-primary" />
                          ملاحظات وتوجيهات المشرف (Coaching Notes):
                        </span>
                        <span className="text-3xs font-mono text-muted-foreground">
                          {activeProcedure.supervisorReview.coachingNotes.length} ملاحظات
                        </span>
                      </div>

                      {activeProcedure.supervisorReview.coachingNotes.length === 0 ? (
                        <p className="text-2xs text-muted-foreground">لا توجد ملاحظات إشرافية معلقة.</p>
                      ) : (
                        <div className="space-y-2">
                          {activeProcedure.supervisorReview.coachingNotes.map((cn) => (
                            <div key={cn.id} className="p-3 rounded-lg border border-border bg-card space-y-1.5 text-2xs">
                              <div className="flex items-center justify-between">
                                <strong className="text-foreground">{cn.author}</strong>
                                <span className="font-mono text-3xs text-muted-foreground">{cn.date}</span>
                              </div>
                              <p className="text-muted-foreground leading-relaxed">{cn.note}</p>
                              {cn.auditorResponse && (
                                <div className="p-2 rounded bg-primary/5 border border-primary/20 text-foreground font-medium mt-1">
                                  💬 <strong className="text-primary">رد المراجع:</strong> {cn.auditorResponse}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Change History / Audit Trail */}
                    <div className="p-4 rounded-xl border border-border bg-muted/20 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                          <History className="w-4 h-4 text-primary" />
                          سجل التعديلات والمسار الرقابي (Audit Trail):
                        </span>
                        <span className="text-3xs font-mono text-muted-foreground">سجل غير قابل للتعديل</span>
                      </div>

                      <div className="space-y-2 max-h-48 overflow-y-auto no-scrollbar">
                        {activeProcedure.changeHistory.map((ch, idx) => (
                          <div key={idx} className="p-2.5 rounded-lg border border-border bg-card text-2xs space-y-0.5">
                            <div className="flex items-center justify-between text-3xs font-mono text-muted-foreground">
                              <span>{ch.author}</span>
                              <span>{ch.timestamp}</span>
                            </div>
                            <strong className="text-foreground block">{ch.action}</strong>
                            <p className="text-muted-foreground text-3xs">{ch.details}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                </CardContent>
              </Card>

            </div>

          </div>

        </TabsContent>

        {/* ======================================================================= */}
        {/* TAB 2: THREE-STAGE EVIDENCE VAULT & CUSTODY CHAIN */}
        {/* ======================================================================= */}
        <TabsContent value="evidence-vault" className="space-y-6">
          
          {/* Action & Filter Bar */}
          <div className="p-4 rounded-xl border border-border bg-card/60 space-y-3">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 absolute right-3 top-3 text-muted-foreground" />
                <Input
                  value={evidenceSearch}
                  onChange={(e) => setEvidenceSearch(e.target.value)}
                  placeholder="بحث في اسم الملف، الكود، المراجع..."
                  className="pr-9 h-10 text-xs rounded-xl"
                />
              </div>

              {/* Filters */}
              <div className="grid grid-cols-2 gap-2 w-full md:w-auto">
                <select
                  value={evidenceStageFilter}
                  onChange={(e) => setEvidenceStageFilter(e.target.value)}
                  className="text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="ALL">كافة مراحل الدليل (٣ مراحل)</option>
                  <option value="ACCEPTED">دليل تم قبوله لدعم استنتاج</option>
                  <option value="REVIEWED">دليل تمت مراجعته والتحقق منه</option>
                  <option value="RECEIVED">دليل تم استلامه فقط</option>
                </select>

                <select
                  value={evidenceReliabilityFilter}
                  onChange={(e) => setEvidenceReliabilityFilter(e.target.value)}
                  className="text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="ALL">كافة مستويات الموثوقية</option>
                  <option value="HIGH">موثوقية عالية (High)</option>
                  <option value="MEDIUM">موثوقية متوسطة (Medium)</option>
                  <option value="LOW">موثوقية منخفضة (Low)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Evidence Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredEvidence.map((ev) => {
              const isAccepted = ev.stage === "ACCEPTED";
              const isReviewed = ev.stage === "REVIEWED";
              const isReceived = ev.stage === "RECEIVED";

              return (
                <Card key={ev.id} className="border-border shadow-xs hover:border-primary/40 transition-all overflow-hidden">
                  <div className="p-5 space-y-4">
                    
                    {/* Header */}
                    <div className="flex items-start justify-between gap-2 pb-3 border-b border-border">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-2xs font-bold text-primary bg-primary/10 px-1.5 py-0.5 rounded-md">
                            {ev.refNo}
                          </span>
                          <span className="font-mono text-3xs text-muted-foreground">
                            مرتبط بـ: {ev.testProcedureRef}
                          </span>
                          {ev.isLocked && (
                            <Badge variant="outline" className="text-3xs border-success/40 text-success bg-success/10 flex items-center gap-1 font-bold">
                              <Lock className="w-2.5 h-2.5" />
                              مقفل ومحمي من الحذف
                            </Badge>
                          )}
                        </div>
                        <h4 className="text-sm font-bold text-foreground line-clamp-1" title={ev.fileName}>
                          {ev.fileName}
                        </h4>
                        <span className="text-3xs text-muted-foreground block font-mono">
                          {ev.fileType} • {(ev.fileSizeBytes / 1024).toFixed(0)} KB
                        </span>
                      </div>

                      {/* Stage Badge */}
                      <Badge
                        variant="outline"
                        className={`text-2xs font-bold px-2.5 py-1 ${
                          isAccepted
                            ? "border-success/40 text-success bg-success/10"
                            : isReviewed
                            ? "border-info/40 text-info bg-info/10"
                            : "border-warning/40 text-warning bg-warning/10"
                        }`}
                      >
                        {ev.stageAr}
                      </Badge>
                    </div>

                    {/* Source, Collector & Hash Details */}
                    <div className="space-y-2 text-xs">
                      <div className="p-3 rounded-xl border border-border bg-muted/20 space-y-1">
                        <div className="flex items-center justify-between text-2xs">
                          <span className="text-muted-foreground">مصدر الدليل:</span>
                          <Badge variant="outline" className="text-3xs font-semibold">
                            {ev.sourceTypeAr}
                          </Badge>
                        </div>
                        <p className="text-2xs text-muted-foreground leading-relaxed pt-1">
                          {ev.sourceDetails}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-2 text-2xs text-muted-foreground">
                        <div>
                          <span>جامع الدليل:</span> <strong className="text-foreground">{ev.collectorName}</strong>
                        </div>
                        <div>
                          <span>تاريخ الجمع:</span> <span className="font-mono text-foreground">{ev.collectedDate}</span>
                        </div>
                      </div>

                      {/* Supported Conclusion */}
                      <div className="p-3 rounded-xl border border-primary/20 bg-primary/5 text-2xs space-y-1">
                        <strong className="text-primary block font-bold">الاستنتاج الرقابي المدعوم بهذا الدليل:</strong>
                        <p className="text-foreground/90 leading-relaxed font-medium">
                          {ev.supportedConclusion}
                        </p>
                      </div>

                      {/* Review Notes / Skepticism Warning */}
                      <div className="text-2xs text-muted-foreground leading-relaxed">
                        <strong className="text-foreground block mb-0.5">ملاحظات التحقق والتدقيق:</strong>
                        <p>{ev.reviewNotes}</p>
                      </div>

                      {/* Tamper-proof Hash */}
                      <div className="pt-2 border-t border-border flex items-center justify-between text-3xs font-mono text-muted-foreground">
                        <span className="truncate max-w-[240px]" title={ev.sha256Hash}>
                          SHA-256: {ev.sha256Hash.substring(0, 24)}...
                        </span>
                        <span className="text-success font-bold flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> سليم ومشفر
                        </span>
                      </div>
                    </div>

                    {/* Action Bar (Stage transitions & delete lock) */}
                    <div className="flex items-center justify-between gap-2 pt-2 border-t border-border">
                      <div className="flex items-center gap-1.5">
                        {isReceived && (
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handleStageTransition(ev.id, "REVIEWED")}
                            className="h-8 text-xs font-bold text-info border-info/30 hover:bg-info/10"
                          >
                            نقل إلى (تمت مراجعته)
                          </Button>
                        )}
                        {isReviewed && (
                          <Button
                            size="sm"
                            className="h-8 text-xs font-bold bg-success text-success-foreground shadow-xs"
                            onClick={() => handleStageTransition(ev.id, "ACCEPTED")}
                          >
                            قبول الدليل وقفله رسمياً
                          </Button>
                        )}
                      </div>

                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleAttemptDeleteEvidence(ev)}
                        className={`h-8 text-xs ${
                          ev.isLocked
                            ? "text-muted-foreground opacity-50 cursor-not-allowed"
                            : "text-destructive hover:bg-destructive/10"
                        }`}
                      >
                        {ev.isLocked ? "مقفل ضد الحذف" : "حذف المسودة"}
                      </Button>
                    </div>

                  </div>
                </Card>
              );
            })}
          </div>

        </TabsContent>

        {/* ======================================================================= */}
        {/* TAB 3: STATISTICAL SAMPLING CALCULATOR */}
        {/* ======================================================================= */}
        <TabsContent value="sampling-calculator" className="space-y-6">
          
          <Card className="border-border shadow-xs overflow-hidden">
            <CardHeader className="bg-muted/20 border-b border-border p-6 space-y-1">
              <CardTitle className="text-base md:text-lg font-black text-foreground flex items-center gap-2">
                <Calculator className="w-5 h-5 text-primary" />
                محرك احتساب العينات الإحصائية الرقابية (AICPA / IIA Attribute Sampling Engine)
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground leading-relaxed">
                تحديد حجم العينة المناسب إحصائياً لاختبار الضوابط وفحص العمليات مع مراعاة تصحيح المجتمع المحدود (Finite Population Correction).
              </CardDescription>
            </CardHeader>

            <CardContent className="p-6 space-y-6">
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                
                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-foreground">حجم المجتمع الإجمالي (N):</Label>
                  <Input
                    type="number"
                    min={10}
                    value={calcPopulation}
                    onChange={(e) => setCalcPopulation(parseInt(e.target.value, 10) || 100)}
                    className="text-xs font-mono h-10"
                  />
                  <span className="text-3xs text-muted-foreground block">إجمالي عدد المعاملات خلال الفترة</span>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-foreground">مستوى الثقة الإحصائي (Confidence Level):</Label>
                  <select
                    value={calcConfidence}
                    onChange={(e) => setCalcConfidence(e.target.value as "90" | "95" | "99")}
                    className="w-full text-xs h-10 rounded-xl border border-input bg-background px-3 font-semibold text-foreground"
                  >
                    <option value="95">95% (المعيار المهني الموصى به)</option>
                    <option value="99">99% (للمناطق عالية الخطورة والاحتيال)</option>
                    <option value="90">90% (للمناطق متوسطة الخطورة)</option>
                  </select>
                  <span className="text-3xs text-muted-foreground block">درجة اليقين المطلوب تحقيقها</span>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-foreground">معدل الانحراف المسموح به (Tolerable Rate %):</Label>
                  <Input
                    type="number"
                    min={1}
                    max={20}
                    value={calcTolerableRate}
                    onChange={(e) => setCalcTolerableRate(parseFloat(e.target.value) || 5)}
                    className="text-xs font-mono h-10"
                  />
                  <span className="text-3xs text-muted-foreground block">الحد الأقصى للخطأ المقبول (عادة 5%)</span>
                </div>

                <div className="space-y-1.5">
                  <Label className="text-xs font-bold text-foreground">معدل الانحراف المتوقع (Expected Rate %):</Label>
                  <Input
                    type="number"
                    min={0}
                    max={10}
                    value={calcExpectedRate}
                    onChange={(e) => setCalcExpectedRate(parseFloat(e.target.value) || 1)}
                    className="text-xs font-mono h-10"
                  />
                  <span className="text-3xs text-muted-foreground block">تقدير المراجع التاريخي للخلل (عادة 1%)</span>
                </div>

              </div>

              {/* Result Calculation Banner */}
              <div className="p-6 rounded-2xl border border-primary/30 bg-primary/5 flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="space-y-1.5 max-w-xl">
                  <Badge variant="outline" className="text-xs font-bold text-primary border-primary/30 bg-primary/10">
                    النتيجة الإحصائية المعتمدة وفق جداول AICPA
                  </Badge>
                  <h3 className="text-2xl font-black text-foreground">
                    حجم العينة الموصى به: <span className="text-primary font-mono">{computedSampleSize} مفردة</span>
                  </h3>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    فحص هذه العينة العشوائية البالغة {computedSampleSize} مفردة يمنح تأكيداً بدرجة ثقة {calcConfidence}% بأن معدل الانحراف في مجتمع العمليات البالغ {calcPopulation.toLocaleString()} لن يتجاوز {calcTolerableRate}%.
                  </p>
                </div>

                <Button
                  onClick={() => {
                    setTestProcedures((prev) =>
                      prev.map((p) =>
                        p.id === activeProcedure.id
                          ? { ...p, sampleSize: computedSampleSize, populationSize: calcPopulation }
                          : p
                      )
                    );
                    setActiveTab("test-procedures");
                  }}
                  className="gap-2 text-xs font-bold bg-primary text-primary-foreground shadow-xs h-11 px-5 flex-shrink-0"
                >
                  <Check className="w-4 h-4" />
                  تطبيق هذه العينة على إجراء الاختبار النشط ({activeProcedure.refNo})
                </Button>
              </div>

            </CardContent>
          </Card>

        </TabsContent>

        {/* ======================================================================= */}
        {/* TAB 4: SCOPE LIMITATIONS & INFORMATION UNAVAILABILITY */}
        {/* ======================================================================= */}
        <TabsContent value="scope-limitations" className="space-y-6">
          
          <div className="p-6 rounded-2xl border border-border bg-card flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                <h3 className="text-base font-bold text-foreground">
                  سجل قيود النطاق وحالات عدم توافر المعلومات (Scope Limitations Register)
                </h3>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                توثيق رسمي لحالات حجب المستندات، تأخر الاستجابة، أو القيود على الأنظمة وأثرها المباشر على كفاية الأدلة والرأي المهني.
              </p>
            </div>

            <Button
              onClick={() => setIsNewScopeLimitModalOpen(true)}
              size="sm"
              className="gap-2 text-xs bg-destructive text-destructive-foreground font-bold shadow-xs flex-shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              تسجيل حالة قيد نطاق جديدة
            </Button>
          </div>

          <div className="space-y-4">
            {scopeLimitations.map((lim) => (
              <Card key={lim.id} className="border-border shadow-xs overflow-hidden">
                <div className="p-5 md:p-6 space-y-4">
                  
                  {/* Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-destructive bg-destructive/10 px-2 py-0.5 rounded-md">
                        {lim.refNo}
                      </span>
                      <h4 className="text-sm md:text-base font-bold text-foreground">
                        {lim.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge
                        variant="outline"
                        className="text-3xs font-bold border-destructive/40 text-destructive bg-destructive/10"
                      >
                        {lim.statusAr}
                      </Badge>
                      {lim.escalatedToAuditCommittee && (
                        <Badge variant="secondary" className="text-3xs font-bold">
                          تم التصعيد للجنة المراجعة 🚨
                        </Badge>
                      )}
                    </div>
                  </div>

                  {/* Body */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                    <div className="space-y-2">
                      <div>
                        <strong className="text-foreground block mb-0.5">المعلومات والبيانات المطلوبة:</strong>
                        <p className="text-muted-foreground leading-relaxed">{lim.requestedInformation}</p>
                      </div>
                      <div className="text-2xs text-muted-foreground">
                        <span>الإدارة المسؤولة:</span> <strong className="text-foreground">{lim.targetDepartment}</strong> ({lim.responsibleContact})
                      </div>
                    </div>

                    <div className="space-y-2">
                      <div>
                        <strong className="text-foreground block mb-0.5">تبرير الإدارة لعدم التوفير:</strong>
                        <p className="text-muted-foreground leading-relaxed">💬 {lim.managementJustification}</p>
                      </div>
                      <div>
                        <strong className="text-destructive block mb-0.5">الأثر على الرأي المهني لنطاق المراجعة:</strong>
                        <p className="text-destructive font-medium leading-relaxed">⚠️ {lim.impactOnAuditOpinionAr}</p>
                      </div>
                    </div>
                  </div>

                  {/* Compensating Procedures */}
                  <div className="p-3.5 rounded-xl border border-primary/20 bg-primary/5 text-xs space-y-1">
                    <strong className="text-primary block font-bold">الإجراءات البديلة التعويضية المطبقة (Compensating Audit Procedures):</strong>
                    <p className="text-foreground/90 leading-relaxed font-medium">
                      {lim.compensatingProcedures}
                    </p>
                  </div>

                </div>
              </Card>
            ))}
          </div>

        </TabsContent>

        {/* ======================================================================= */}
        {/* TAB 5: 5C FINDINGS SUMMARY */}
        {/* ======================================================================= */}
        <TabsContent value="findings-summary" className="space-y-6">
          
          <div className="p-6 rounded-2xl border border-border bg-card flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <FileCheck2 className="w-4 h-4 text-primary" />
                الملاحظات الرقابية المصاغة وفق العناصر الخماسية (5 C's Findings)
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                كل ملاحظة رقابية مهنية يجب أن تستند إلى أدلة مقبولة رسمياً وتربط بين المعيار، الواقع، السبب، الأثر، والتوصية.
              </p>
            </div>

            <Button
              onClick={() => {
                setFndTitle(`ملاحظة ناتجة عن فحص ورقة العمل: ${activeProcedure.refNo}`);
                setFndCriteria(`السياسة المعتمدة وضوابط: ${activeProcedure.title}`);
                setFndCondition(`أظهر فحص العينة المكونة من ${activeProcedure.sampleSize} مفردة وجود ${activeProcedure.exceptionsCount} حالات انحراف جوهرية.`);
                setIsNewFindingModalOpen(true);
              }}
              size="sm"
              className="gap-2 text-xs bg-primary text-primary-foreground font-bold shadow-xs flex-shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              إضافة ملاحظة خماسية جديدة
            </Button>
          </div>

          <div className="p-6 rounded-2xl border border-border bg-card/60 space-y-4 text-xs">
            <p className="text-muted-foreground">
              يتم استعراض وإدارة سجل الملاحظات التفصيلي ومتابعة خطط المعالجة التنفيذية عبر تبويب <strong className="text-foreground">«حوكمة ومتابعة التوصيات»</strong> بالمنصة.
            </p>
          </div>

        </TabsContent>

      </Tabs>

      {/* ========================================================================= */}
      {/* 3. DIALOG: UPLOAD EVIDENCE MODAL */}
      {/* ========================================================================= */}
      <Dialog open={isUploadEvidenceModalOpen} onOpenChange={setIsUploadEvidenceModalOpen}>
        <DialogContent className="max-w-2xl text-right p-6 rounded-2xl bg-card border-border">
          <DialogHeader className="space-y-1 border-b border-border pb-3 text-right">
            <DialogTitle className="text-base font-black text-foreground">
              رفع وتوثيق دليل مراجعة جديد وتحديد سلسلة العهدة
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              تحديد مصدر الدليل وموثوقيته وتوثيق تاريخ الجمع ومسار التحقق الميداني
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleUploadEvidenceSubmit} className="space-y-3 py-2 text-xs">
            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">اسم ملف الدليل:</label>
              <Input
                value={newEvFileName}
                onChange={(e) => setNewEvFileName(e.target.value)}
                placeholder="مثال: Bank_Statement_Dec_2025_SNB.pdf"
                className="text-xs h-9"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">نوع ومصدر الدليل:</label>
                <select
                  value={newEvSourceType}
                  onChange={(e) => setNewEvSourceType(e.target.value as EvidenceSourceType)}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="DIRECT_SYSTEM_LOG">سجل مباشر من النظام وقاعدة البيانات (الأعلى موثوقية)</option>
                  <option value="EXTERNAL_THIRD_PARTY">تأكيد مباشر من طرف ثالث خارجي (بنوك/موردين)</option>
                  <option value="PHYSICAL_OBSERVATION">معاينة وجرد مادي مباشر</option>
                  <option value="INDEPENDENT_CALCULATION">احتساب مستقل للمراجع</option>
                  <option value="MANAGEMENT_PROVIDED">مستند مقدم من الإدارة محل الفحص (يتطلب تدقيقاً)</option>
                </select>
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">تقدير الموثوقية (Reliability):</label>
                <select
                  value={newEvReliability}
                  onChange={(e) => setNewEvReliability(e.target.value as EvidenceReliability)}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="HIGH">موثوقية عالية (High Reliability)</option>
                  <option value="MEDIUM">موثوقية متوسطة (Medium Reliability)</option>
                  <option value="LOW">موثوقية منخفضة / غير مؤيد (Low Reliability)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">تفاصيل مصدر الدليل وكيفية الحصول عليه:</label>
              <Textarea
                rows={2}
                value={newEvSourceDetails}
                onChange={(e) => setNewEvSourceDetails(e.target.value)}
                placeholder="تحديد الشخص والجهة وتاريخ وطريقة الاستخراج والتسليم..."
                className="text-xs"
                required
              />
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">الاستنتاج الرقابي المراد دعمه بهذا الدليل:</label>
              <Input
                value={newEvSupportedConclusion}
                onChange={(e) => setNewEvSupportedConclusion(e.target.value)}
                placeholder="بيان الحقيقة أو الخلل الذي يثبته هذا المستند..."
                className="text-xs h-9"
                required
              />
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">ملاحظات الفحص والتدقيق (Professional Skepticism):</label>
              <Textarea
                rows={2}
                value={newEvReviewNotes}
                onChange={(e) => setNewEvReviewNotes(e.target.value)}
                placeholder="هل تم التحقق من أختام المستند؟ هل طوبق مع قاعدة البيانات؟"
                className="text-xs"
              />
            </div>

            <DialogFooter className="border-t border-border pt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsUploadEvidenceModalOpen(false)}
                className="text-xs"
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                size="sm"
                className="text-xs font-bold bg-primary text-primary-foreground"
              >
                إدخال الدليل في مرحلة (تم استلامه)
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* ========================================================================= */}
      {/* 4. DIALOG: NEW SCOPE LIMITATION MODAL */}
      {/* ========================================================================= */}
      <Dialog open={isNewScopeLimitModalOpen} onOpenChange={setIsNewScopeLimitModalOpen}>
        <DialogContent className="max-w-2xl text-right p-6 rounded-2xl bg-card border-border">
          <DialogHeader className="space-y-1 border-b border-border pb-3 text-right">
            <DialogTitle className="text-base font-black text-foreground">
              تسجيل قيد على نطاق المراجعة أو تعذر توفير المعلومات
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              حصر رسمي لامتناع أو تأخر الإدارة عن تزويد البيانات وأثره على الرأي المهني
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddScopeLimitSubmit} className="space-y-3 py-2 text-xs">
            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">عنوان القيد / النقص:</label>
              <Input
                value={newLimTitle}
                onChange={(e) => setNewLimTitle(e.target.value)}
                placeholder="مثال: حجب سجلات التدقيق التقني للنظام السحابي..."
                className="text-xs h-9"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الإدارة المسؤولة:</label>
                <Input
                  value={newLimTargetDept}
                  onChange={(e) => setNewLimTargetDept(e.target.value)}
                  placeholder="مثال: إدارة العقود وتقنية المعلومات..."
                  className="text-xs h-9"
                  required
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">طبيعة القيد:</label>
                <select
                  value={newLimStatus}
                  onChange={(e) => setNewLimStatus(e.target.value as ScopeLimitationRecord["status"])}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="RESTRICTED_ACCESS">تقييد وصول / رفض تزويد البيانات</option>
                  <option value="UNAVAILABLE">معلومات مفقودة أو غير متوفرة</option>
                  <option value="DELAYED">تأخر غير مبرر يهدد الجدول الزمني</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">البيانات والمستندات المطلوبة تفصيلاً:</label>
              <Textarea
                rows={2}
                value={newLimRequestedInfo}
                onChange={(e) => setNewLimRequestedInfo(e.target.value)}
                placeholder="بيان ما تم طلبه بالتواريخ والمراسلات الرسمية..."
                className="text-xs"
                required
              />
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">مبررات الإدارة لعدم التوفير:</label>
              <Textarea
                rows={2}
                value={newLimJustification}
                onChange={(e) => setNewLimJustification(e.target.value)}
                placeholder="أسباب الإدارة المكتوبة أو إفادتهم الرسمية..."
                className="text-xs"
              />
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">الإجراءات التعويضية البديلة المطبقة:</label>
              <Input
                value={newLimCompensating}
                onChange={(e) => setNewLimCompensating(e.target.value)}
                placeholder="ماذا سيفعل الفريق الميداني لتعويض هذا النقص؟"
                className="text-xs h-9"
              />
            </div>

            <div className="flex items-center gap-2 pt-2">
              <input
                type="checkbox"
                id="escalateCb"
                checked={newLimEscalate}
                onChange={(e) => setNewLimEscalate(e.target.checked)}
                className="rounded border-input text-primary focus:ring-primary"
              />
              <label htmlFor="escalateCb" className="text-2xs font-bold text-foreground cursor-pointer">
                تصعيد القيد فورياً إلى لجنة المراجعة بمجلس الإدارة (Audit Committee Escalation)
              </label>
            </div>

            <DialogFooter className="border-t border-border pt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsNewScopeLimitModalOpen(false)}
                className="text-xs"
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                size="sm"
                className="text-xs font-bold bg-destructive text-destructive-foreground"
              >
                حفظ وإدراج في سجل قيود النطاق
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* ========================================================================= */}
      {/* 5. DIALOG: ADD COACHING NOTE MODAL */}
      {/* ========================================================================= */}
      <Dialog open={isAddCoachingNoteModalOpen} onOpenChange={setIsAddCoachingNoteModalOpen}>
        <DialogContent className="max-w-lg text-right p-6 rounded-2xl bg-card border-border">
          <DialogHeader className="space-y-1 border-b border-border pb-3 text-right">
            <DialogTitle className="text-base font-black text-foreground">
              إضافة ملاحظة توجيهية إشرافية (Coaching Note)
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              تدوين استفسار أو طلب استكمال أدلة موجه لرئيس الفريق الميداني
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddCoachingNoteSubmit} className="space-y-3 py-2 text-xs">
            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">نص الملاحظة والتوجيه:</label>
              <Textarea
                rows={4}
                value={newCoachingText}
                onChange={(e) => setNewCoachingText(e.target.value)}
                placeholder="اكتب التوجيه المهني أو طلب فحص عينة إضافية..."
                className="text-xs"
                required
              />
            </div>

            <DialogFooter className="border-t border-border pt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsAddCoachingNoteModalOpen(false)}
                className="text-xs"
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                size="sm"
                className="text-xs font-bold bg-primary text-primary-foreground"
              >
                إصدار الملاحظة لورقة العمل
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

      {/* ========================================================================= */}
      {/* 6. DIALOG: NEW 5C FINDING MODAL */}
      {/* ========================================================================= */}
      <Dialog open={isNewFindingModalOpen} onOpenChange={setIsNewFindingModalOpen}>
        <DialogContent className="max-w-2xl text-right p-6 rounded-2xl bg-card border-border">
          <DialogHeader className="space-y-1 border-b border-border pb-3 text-right">
            <DialogTitle className="text-base font-black text-foreground">
              صياغة الملاحظة الرقابية بالعناصر الخماسية (5 C's Finding)
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              توثيق المعيار، الواقع، السبب، الأثر، والتوصية استناداً إلى نتائج الفحص
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleCreateFindingFromTest} className="space-y-3 py-2 text-xs">
            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">عنوان الملاحظة:</label>
              <Input
                value={fndTitle}
                onChange={(e) => setFndTitle(e.target.value)}
                className="text-xs h-9"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">1. المعيار (Criteria) - ما يجب أن يكون:</label>
                <Textarea
                  rows={2}
                  value={fndCriteria}
                  onChange={(e) => setFndCriteria(e.target.value)}
                  className="text-xs"
                  required
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">2. الواقع الفعلي (Condition) - ما وُجد فعلاً:</label>
                <Textarea
                  rows={2}
                  value={fndCondition}
                  onChange={(e) => setFndCondition(e.target.value)}
                  className="text-xs"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">3. السبب الجذري (Cause) - لماذا حدث الخلل:</label>
                <Textarea
                  rows={2}
                  value={fndCause}
                  onChange={(e) => setFndCause(e.target.value)}
                  placeholder="ثغرة في النظام، غياب الإشراف، عدم وضوح السياسة..."
                  className="text-xs"
                  required
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">4. الأثر والمخاطر (Consequence):</label>
                <Textarea
                  rows={2}
                  value={fndConsequence}
                  onChange={(e) => setFndConsequence(e.target.value)}
                  placeholder="هدر مالي، مخالفة نظامية، تعطل تشغيلي..."
                  className="text-xs"
                  required
                />
              </div>
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">5. التوصية التصحيحية (Corrective Action):</label>
              <Textarea
                rows={2}
                value={fndAction}
                onChange={(e) => setFndAction(e.target.value)}
                placeholder="الإجراء المستدام لعلاج السبب الجذري..."
                className="text-xs"
                required
              />
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">درجة الأهمية:</label>
                <select
                  value={fndSeverity}
                  onChange={(e) => setFndSeverity(e.target.value as Finding5C["severity"])}
                  className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="Critical">حرجة (Critical)</option>
                  <option value="High">مرتفعة (High)</option>
                  <option value="Medium">متوسطة (Medium)</option>
                  <option value="Low">منخفضة (Low)</option>
                </select>
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">الأثر المالي التقديري (ر.س):</label>
                <Input
                  type="number"
                  value={fndExposure}
                  onChange={(e) => setFndExposure(parseFloat(e.target.value) || 0)}
                  className="text-xs h-9 font-mono"
                />
              </div>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">تاريخ المعالجة المستهدف:</label>
                <Input
                  type="date"
                  value={fndDate}
                  onChange={(e) => setFndDate(e.target.value)}
                  className="text-xs h-9 font-mono"
                />
              </div>
            </div>

            <DialogFooter className="border-t border-border pt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsNewFindingModalOpen(false)}
                className="text-xs"
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                size="sm"
                className="text-xs font-bold bg-primary text-primary-foreground"
              >
                حفظ وإدراج في تقرير الملاحظات
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

    </div>
  );
}
