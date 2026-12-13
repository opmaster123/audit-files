import React, { useState, useMemo } from "react";
import {
  Cpu,
  Database,
  Search,
  Filter,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  FileText,
  Play,
  RotateCcw,
  BarChart3,
  Layers,
  ArrowRight,
  TrendingUp,
  Building2,
  Calendar,
  Clock,
  ExternalLink,
  ShieldAlert,
  ShieldCheck,
  Printer,
  Plus,
  HelpCircle,
  FolderTree,
  ChevronDown,
  Scale,
  SlidersHorizontal,
  Workflow,
  Lock,
  GitMerge,
  Eye,
  FileSearch,
  UploadCloud,
  FileSpreadsheet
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
  DataImportSource,
  AuditAnalyticsRule,
  FlaggedAuditException,
  CrossBranchComparativeMetric,
  AuditAnalyticsTestCategory,
} from "./smart-audit-types";

import {
  INITIAL_DATA_SOURCES,
  INITIAL_ANALYTICS_RULES,
  INITIAL_FLAGGED_EXCEPTIONS,
  INITIAL_CROSS_BRANCH_METRICS,
} from "./smart-audit-analytics-mock-data";

export default function SmartAuditDataAnalyticsUnit() {
  const [activeTab, setActiveTab] = useState<string>("investigation-queue");

  // State
  const [dataSources, setDataSources] = useState<DataImportSource[]>(INITIAL_DATA_SOURCES);
  const [rules, setRules] = useState<AuditAnalyticsRule[]>(INITIAL_ANALYTICS_RULES);
  const [exceptions, setExceptions] = useState<FlaggedAuditException[]>(INITIAL_FLAGGED_EXCEPTIONS);
  const [branchMetrics] = useState<CrossBranchComparativeMetric[]>(INITIAL_CROSS_BRANCH_METRICS);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");

  // Interactive Investigation Modal
  const [selectedException, setSelectedException] = useState<FlaggedAuditException | null>(null);
  const [investigationNotes, setInvestigationNotes] = useState<string>("");
  const [investigationAction, setInvestigationAction] = useState<FlaggedAuditException["humanReviewStatus"]>("Under Investigation");

  // Modals for Rules & Import
  const [isNewRuleModalOpen, setIsNewRuleModalOpen] = useState<boolean>(false);
  const [isImportSourceModalOpen, setIsImportSourceModalOpen] = useState<boolean>(false);
  const [isBatchRunning, setIsBatchRunning] = useState<boolean>(false);
  const [batchRunSuccessMsg, setBatchRunSuccessMsg] = useState<string | null>(null);

  // New Data Source Form
  const [newSrcName, setNewSrcName] = useState<string>("");
  const [newSrcType, setNewSrcType] = useState<DataImportSource["sourceType"]>("FILE_UPLOAD_CSV_EXCEL");
  const [newSrcAuth, setNewSrcAuth] = useState<string>("أ. عبد الله الشمري");

  // Aggregated Metrics
  const metrics = useMemo(() => {
    let totalTestedRecords = 0;
    dataSources.forEach((s) => (totalTestedRecords += s.recordsCount));

    const totalExceptionsCount = exceptions.length;
    const pendingReviewCount = exceptions.filter((e) => e.humanReviewStatus === "Pending Human Review").length;
    const underInvestigationCount = exceptions.filter((e) => e.humanReviewStatus === "Under Investigation").length;
    const clearedCount = exceptions.filter((e) => e.humanReviewStatus === "Cleared by Auditor").length;
    const escalatedCount = exceptions.filter((e) => e.humanReviewStatus === "Escalated to 5C Finding").length;

    const totalValueUnderScrutiny = exceptions
      .filter((e) => e.humanReviewStatus !== "Cleared by Auditor")
      .reduce((sum, e) => sum + e.amountSAR, 0);

    return {
      totalTestedRecords,
      totalExceptionsCount,
      pendingReviewCount,
      underInvestigationCount,
      clearedCount,
      escalatedCount,
      totalValueUnderScrutiny,
    };
  }, [dataSources, exceptions]);

  // Filtered Exceptions
  const filteredExceptions = useMemo(() => {
    return exceptions.filter((exc) => {
      const matchSearch =
        exc.transactionRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exc.ruleTitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exc.flagReason.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exc.branchOrEntity.toLowerCase().includes(searchQuery.toLowerCase()) ||
        exc.assignedInvestigator.toLowerCase().includes(searchQuery.toLowerCase());

      const matchCat = categoryFilter === "ALL" || exc.category === categoryFilter;
      const matchStatus = statusFilter === "ALL" || exc.humanReviewStatus === statusFilter;

      return matchSearch && matchCat && matchStatus;
    });
  }, [exceptions, searchQuery, categoryFilter, statusFilter]);

  // Handlers
  const handleRunBatchAnalytics = () => {
    setIsBatchRunning(true);
    setBatchRunSuccessMsg(null);
    setTimeout(() => {
      setIsBatchRunning(false);
      setBatchRunSuccessMsg(
        `اكتمل تشغيل 8 خوارزميات فحص آلي على ${metrics.totalTestedRecords.toLocaleString()} سجل مالي وتشغيلي؛ تم تأكيد سلامة 99.85% من البيانات ورصد 5 حالات تستحق الفحص والتحقق البشري.`
      );
      setRules((prev) =>
        prev.map((r) => ({
          ...r,
          lastRunTime: new Date().toISOString().replace("T", " ").substring(0, 16),
        }))
      );
    }, 1200);
  };

  const handleOpenInvestigation = (exc: FlaggedAuditException) => {
    setSelectedException(exc);
    setInvestigationNotes(exc.auditorWorkNotes || "");
    setInvestigationAction(exc.humanReviewStatus);
  };

  const handleSaveInvestigation = () => {
    if (!selectedException) return;

    setExceptions((prev) =>
      prev.map((exc) => {
        if (exc.id !== selectedException.id) return exc;

        let statusAr = "بانتظار الفحص البشري";
        if (investigationAction === "Under Investigation") statusAr = "قيد التحقيق الميداني";
        if (investigationAction === "Cleared by Auditor") statusAr = "تمت التبرئة والفحص (استثناء مبرر)";
        if (investigationAction === "Escalated to 5C Finding") statusAr = "تم التصعيد لملاحظة خماسية رسمية";

        return {
          ...exc,
          humanReviewStatus: investigationAction,
          humanReviewStatusAr: statusAr,
          auditorWorkNotes: investigationNotes,
          dispositionDate: new Date().toISOString().split("T")[0],
        };
      })
    );

    setSelectedException(null);
  };

  const handleAddDataSourceSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSrcName.trim()) return;

    const newSource: DataImportSource = {
      id: `src-${Date.now()}`,
      name: newSrcName,
      sourceType: newSrcType,
      sourceTypeAr:
        newSrcType === "FILE_UPLOAD_CSV_EXCEL"
          ? "ملف مستورد (CSV / Excel Import)"
          : newSrcType === "DIRECT_ERP_CONNECTOR"
          ? "ربط آلي مباشر بقاعدة بيانات ERP"
          : "عرض مؤمن لقاعدة البيانات",
      status: "IMPORTED",
      statusAr: "مستورد ومطابق",
      recordsCount: Math.floor(1000 + Math.random() * 15000),
      lastSyncDate: new Date().toISOString().replace("T", " ").substring(0, 16),
      authorizedBy: newSrcAuth,
      schemaFields: ["Record_ID", "Date", "Description", "Amount", "Department", "User_Code"],
    };

    setDataSources((prev) => [newSource, ...prev]);
    setIsImportSourceModalOpen(false);
    setNewSrcName("");
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HEADER & PROFESSIONAL SKEPTICISM BANNER */}
      {/* ========================================================================= */}
      <div className="p-6 md:p-8 rounded-2xl border border-border bg-card shadow-xs space-y-6">
        
        {/* Top Badges & Utilities */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="px-3.5 py-1 text-xs font-bold rounded-full border-primary/30 bg-primary/5 text-primary flex items-center gap-1.5">
              <Cpu className="w-3.5 h-3.5" />
              الوحدة الحادية عشرة: تحليل البيانات واختبارات المراجعة الشاملة (Audit Data Analytics & CAATs)
            </Badge>
            <Badge variant="secondary" className="text-2xs font-mono hidden sm:inline-flex">
              IIA Standard 2320 • AICPA Audit Data Analytics
            </Badge>
          </div>

          <div className="flex items-center gap-2">
            <Button
              onClick={handleRunBatchAnalytics}
              disabled={isBatchRunning}
              size="sm"
              className="gap-2 text-xs bg-primary text-primary-foreground font-bold shadow-xs h-9"
            >
              {isBatchRunning ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                  جارٍ تشغيل خوارزميات الفحص...
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5" />
                  تشغيل حزمة الفحص الشامل للبيانات
                </>
              )}
            </Button>

            <Button
              onClick={() => setIsImportSourceModalOpen(true)}
              size="sm"
              variant="outline"
              className="gap-2 text-xs border-border hover:bg-muted font-bold h-9"
            >
              <UploadCloud className="w-3.5 h-3.5" />
              استيراد ملف / ربط نظام
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              className="gap-1.5 text-xs border-border hover:bg-muted font-medium h-9"
            >
              <Printer className="w-3.5 h-3.5 text-muted-foreground" />
              تصدير نتائج التحليل
            </Button>
          </div>
        </div>

        {/* Golden Rule Banner: NEVER Confirm Fraud Based on Automated Indicator Alone */}
        <div className="p-4 rounded-xl border border-warning/40 bg-warning/5 flex items-start gap-3 text-xs leading-relaxed">
          <div className="p-2 rounded-lg bg-warning/20 text-warning flex-shrink-0 mt-0.5">
            <ShieldAlert className="w-4 h-4" />
          </div>
          <div>
            <strong className="text-warning block text-xs font-bold mb-0.5">
              القاعدة المهنية الإلزامية لتصنيف المؤشرات الآلية:
            </strong>
            <p className="text-foreground/90 font-medium">
              «لا تصف أي معاملة بأنها احتيال مؤكد بناءً على مؤشر آلي فقط؛ بل صنفها باعتبارها <span className="underline font-bold text-primary">حالة تستحق الفحص والتحقق (Worthy of Investigation)</span>. قد تكون الاستثناءات ناجمة عن ممارسات تشغيلية طارئة أو أخطاء إدخال بيانات غير مقصودة، ولا يثبت القصور أو الاحتيال إلا باكتمال التحقيق البشري المستقل والأدلة المؤيدة».
            </p>
          </div>
        </div>

        {batchRunSuccessMsg && (
          <div className="p-4 rounded-xl border border-success/30 bg-success/10 text-xs font-bold text-success flex items-center gap-2 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4" />
            {batchRunSuccessMsg}
          </div>
        )}

        {/* Metrics Bar */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-2">
          
          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">إجمالي السجلات المفحوصة</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-foreground font-mono">
                {metrics.totalTestedRecords.toLocaleString()}
              </span>
              <span className="text-2xs font-semibold text-primary">سجل</span>
            </div>
            <Progress value={100} className="h-1 bg-muted" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">قواعد التحليل المطبقة</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-foreground">{rules.length}</span>
              <Badge variant="outline" className="text-3xs font-mono border-primary/30 text-primary">CAATs</Badge>
            </div>
            <Progress value={100} className="h-1" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">حالات تستحق الفحص</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-destructive">{metrics.totalExceptionsCount}</span>
              <span className="text-2xs text-muted-foreground">حالة رُصدت</span>
            </div>
            <Progress value={metrics.totalExceptionsCount > 0 ? 100 : 0} className="h-1" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">بانتظار الفحص البشري</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-warning">{metrics.pendingReviewCount + metrics.underInvestigationCount}</span>
              <Badge variant="secondary" className="text-3xs font-bold">Queue</Badge>
            </div>
            <Progress value={metrics.pendingReviewCount > 0 ? 100 : 0} className="h-1" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">حالات تمت تبرئتها</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-success">{metrics.clearedCount}</span>
              <span className="text-2xs font-bold text-success">Cleared</span>
            </div>
            <Progress value={metrics.clearedCount > 0 ? 100 : 0} className="h-1" />
          </div>

          <div className="p-3.5 rounded-xl border border-border bg-card shadow-2xs space-y-1">
            <span className="text-2xs font-bold text-muted-foreground block">المبالغ تحت التحقق</span>
            <div className="flex items-baseline justify-between">
              <span className="text-xl font-black text-foreground font-mono">
                {(metrics.totalValueUnderScrutiny / 1000).toFixed(0)} ألف
              </span>
              <span className="text-3xs text-muted-foreground">ر.س</span>
            </div>
            <Progress value={metrics.totalValueUnderScrutiny > 0 ? 100 : 0} className="h-1" />
          </div>

        </div>

      </div>

      {/* ========================================================================= */}
      {/* 2. SUB-TABS NAVIGATION */}
      {/* ========================================================================= */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full space-y-6">
        
        <TabsList className="w-full justify-start h-12 bg-muted/30 p-1 rounded-xl border border-border gap-1 overflow-x-auto no-scrollbar">
          
          <TabsTrigger
            value="investigation-queue"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <AlertTriangle className="w-3.5 h-3.5 text-destructive" />
            طابور الحالات الاستثنائية والتحقق البشري ({exceptions.length})
          </TabsTrigger>

          <TabsTrigger
            value="analytics-rules"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-primary" />
            مكتبة قواعد واختبارات المراجعة الآلية ({rules.length})
          </TabsTrigger>

          <TabsTrigger
            value="cross-branch"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <Building2 className="w-3.5 h-3.5 text-primary" />
            المقارنة المعيارية بين الفروع والفترات
          </TabsTrigger>

          <TabsTrigger
            value="data-sources"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <Database className="w-3.5 h-3.5 text-primary" />
            مصادر البيانات المربوطة وسجل الاستيراد ({dataSources.length})
          </TabsTrigger>

          <TabsTrigger
            value="benford-lab"
            className="data-[state=active]:bg-card data-[state=active]:text-foreground data-[state=active]:shadow-xs rounded-lg px-4 py-2 text-xs font-bold flex items-center gap-2"
          >
            <BarChart3 className="w-3.5 h-3.5 text-primary" />
            مختبر قانون بنفورد الإحصائي والقيم الشاذة
          </TabsTrigger>

        </TabsList>

        {/* ======================================================================= */}
        {/* TAB 1: HUMAN-IN-THE-LOOP INVESTIGATION QUEUE */}
        {/* ======================================================================= */}
        <TabsContent value="investigation-queue" className="space-y-6">
          
          {/* Action & Filter Bar */}
          <div className="p-4 rounded-xl border border-border bg-card/60 space-y-3">
            <div className="flex flex-col md:flex-row items-center justify-between gap-3">
              <div className="relative w-full md:w-80">
                <Search className="w-4 h-4 absolute right-3 top-3 text-muted-foreground" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="بحث في مرجع المعاملة، السبب، الفرع، المحقق..."
                  className="pr-9 h-10 text-xs rounded-xl"
                />
              </div>

              {/* Filters */}
              <div className="grid grid-cols-2 gap-2 w-full md:w-auto">
                <select
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  className="text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="ALL">كافة أنواع التحليلات</option>
                  <option value="DUPLICATES">معاملات ومدفوعات مكررة</option>
                  <option value="SPLIT_TRANSACTIONS">عمليات مجزأة</option>
                  <option value="SIMILAR_ENTITIES">تطابق الحسابات والبيانات</option>
                  <option value="MANUAL_JOURNALS">قيود يدوية وتعديلات بعد الإقفال</option>
                  <option value="OFF_HOURS">عمليات خارج أوقات العمل</option>
                </select>

                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
                >
                  <option value="ALL">كافة حالات التحقق البشري</option>
                  <option value="Pending Human Review">بانتظار الفحص البشري</option>
                  <option value="Under Investigation">قيد التحقيق الميداني</option>
                  <option value="Cleared by Auditor">تمت التبرئة والفحص</option>
                  <option value="Escalated to 5C Finding">تم التصعيد لملاحظة خماسية</option>
                </select>
              </div>
            </div>
          </div>

          {/* Exceptions Table / Cards */}
          <div className="space-y-4">
            {filteredExceptions.map((exc) => {
              const isCleared = exc.humanReviewStatus === "Cleared by Auditor";
              const isEscalated = exc.humanReviewStatus === "Escalated to 5C Finding";
              const isUnderInvestigation = exc.humanReviewStatus === "Under Investigation";

              return (
                <Card key={exc.id} className="border-border shadow-xs hover:border-primary/40 transition-all overflow-hidden">
                  <div className="p-5 md:p-6 space-y-4">
                    
                    {/* Header */}
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-3 border-b border-border">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                            {exc.transactionRef}
                          </span>
                          <span className="text-xs font-mono text-muted-foreground">
                            القاعدة: {exc.ruleCode} – {exc.ruleTitle}
                          </span>
                          <Badge variant="outline" className="text-3xs font-semibold">
                            {exc.categoryAr}
                          </Badge>
                        </div>
                        <h4 className="text-sm md:text-base font-bold text-foreground">
                          {exc.branchOrEntity}
                        </h4>
                      </div>

                      {/* Human Status Badge */}
                      <Badge
                        variant="outline"
                        className={`text-xs font-bold px-3 py-1 self-start sm:self-auto ${
                          isCleared
                            ? "border-success/40 text-success bg-success/10"
                            : isEscalated
                            ? "border-destructive/40 text-destructive bg-destructive/10"
                            : isUnderInvestigation
                            ? "border-primary/40 text-primary bg-primary/10"
                            : "border-warning/40 text-warning bg-warning/10"
                        }`}
                      >
                        {exc.humanReviewStatusAr}
                      </Badge>
                    </div>

                    {/* Flag Reason Box */}
                    <div className="p-3.5 rounded-xl border border-border bg-muted/20 text-xs space-y-1">
                      <strong className="text-foreground block font-bold">
                        مؤشر الاشتباه الآلي المرصود (Automated Flag):
                      </strong>
                      <p className="text-muted-foreground leading-relaxed">
                        {exc.flagReason}
                      </p>
                    </div>

                    {/* Transaction Details & Audit Trail Traceability */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                      
                      <div className="p-3 rounded-lg border border-border bg-card space-y-1">
                        <span className="text-3xs text-muted-foreground block">القيمة والمبلغ المالي:</span>
                        <strong className="text-base font-black text-foreground font-mono">
                          {exc.amountSAR.toLocaleString()} ر.س
                        </strong>
                        <span className="text-3xs text-muted-foreground block font-mono">التاريخ: {exc.transactionDate}</span>
                      </div>

                      <div className="p-3 rounded-lg border border-border bg-card space-y-1">
                        <span className="text-3xs text-muted-foreground block">التتبع للنظام الأصلي (Audit Trail):</span>
                        <strong className="text-2xs text-foreground block font-mono">
                          {exc.auditTrailData.originalSystem}
                        </strong>
                        <span className="text-3xs text-muted-foreground block font-mono">
                          المستخدم: {exc.auditTrailData.userAccount}
                        </span>
                        <span className="text-3xs text-muted-foreground block font-mono">
                          الوقت: {exc.auditTrailData.timestamp}
                        </span>
                      </div>

                      <div className="p-3 rounded-lg border border-border bg-card space-y-1">
                        <span className="text-3xs text-muted-foreground block">المحقق الميداني والمسؤول:</span>
                        <strong className="text-xs text-foreground block">
                          {exc.assignedInvestigator}
                        </strong>
                        <span className="text-3xs text-primary font-bold block mt-1">
                          التصنيف: {exc.investigationClassificationAr}
                        </span>
                      </div>

                    </div>

                    {/* Auditor Work Notes */}
                    {exc.auditorWorkNotes && (
                      <div className="p-3.5 rounded-xl border border-primary/20 bg-primary/5 text-2xs space-y-1">
                        <strong className="text-primary block font-bold">نتائج الفحص والتحقق البشري للمراجع:</strong>
                        <p className="text-foreground/90 leading-relaxed font-medium">
                          {exc.auditorWorkNotes}
                        </p>
                      </div>
                    )}

                    {/* Action Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-border">
                      <div className="text-3xs text-muted-foreground">
                        {exc.dispositionDate ? `تاريخ التصرف: ${exc.dispositionDate}` : "قيد المتابعة والتدقيق"}
                      </div>

                      <div className="flex items-center gap-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleOpenInvestigation(exc)}
                          className="h-8 text-xs font-bold gap-1.5 border-border hover:bg-muted"
                        >
                          <FileSearch className="w-3.5 h-3.5 text-primary" />
                          <span>فتح ملف التحقق البشري وتدوين النتيجة</span>
                        </Button>
                      </div>
                    </div>

                  </div>
                </Card>
              );
            })}
          </div>

        </TabsContent>

        {/* ======================================================================= */}
        {/* TAB 2: ANALYTICS RULES LIBRARY */}
        {/* ======================================================================= */}
        <TabsContent value="analytics-rules" className="space-y-6">
          
          <div className="p-6 rounded-2xl border border-border bg-card flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-primary" />
                مكتبة قواعد واختبارات المراجعة الآلية (CAATs Script Library)
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                خوارزميات فحص واستعلامات برمجية مصممة للتحقق المستمر من الامتثال واكتشاف التجاوزات عبر كامل مجتمع المعاملات.
              </p>
            </div>

            <Button
              onClick={() => setIsNewRuleModalOpen(true)}
              size="sm"
              className="gap-2 text-xs bg-primary text-primary-foreground font-bold shadow-xs flex-shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              إضافة قاعدة فحص جديدة
            </Button>
          </div>

          <div className="space-y-4">
            {rules.map((rule) => (
              <Card key={rule.id} className="border-border shadow-xs overflow-hidden">
                <div className="p-5 md:p-6 space-y-4">
                  
                  {/* Rule Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                        {rule.code}
                      </span>
                      <h4 className="text-sm md:text-base font-bold text-foreground">
                        {rule.title}
                      </h4>
                    </div>

                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-3xs font-semibold">
                        {rule.categoryAr}
                      </Badge>
                      <Badge
                        variant="outline"
                        className={`text-3xs font-bold ${
                          rule.severity === "High"
                            ? "border-destructive/40 text-destructive bg-destructive/10"
                            : "border-warning/40 text-warning bg-warning/10"
                        }`}
                      >
                        أهمية {rule.severityAr}
                      </Badge>
                    </div>
                  </div>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {rule.description}
                  </p>

                  {/* Query Logic Code Box */}
                  <div className="p-3 rounded-xl border border-border bg-muted/40 font-mono text-3xs text-foreground space-y-1 overflow-x-auto">
                    <span className="text-3xs font-bold text-primary block">خوارزمية الفحص والاستعلام (SQL / Query Logic):</span>
                    <code>{rule.queryLogic}</code>
                  </div>

                  {/* Stats & Limitations */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs pt-1">
                    <div className="p-2.5 rounded-lg border border-border bg-card">
                      <span className="text-3xs text-muted-foreground block">السجلات المفحوصة والمطابقة:</span>
                      <strong className="text-xs font-bold text-foreground font-mono">
                        {rule.totalTested.toLocaleString()} سجل
                      </strong>
                    </div>

                    <div className="p-2.5 rounded-lg border border-border bg-card">
                      <span className="text-3xs text-muted-foreground block">معدل الخطأ المتوقع (Expected Error Rate):</span>
                      <strong className="text-xs font-bold text-primary font-mono">
                        {rule.expectedErrorRate}%
                      </strong>
                    </div>

                    <div className="p-2.5 rounded-lg border border-border bg-card">
                      <span className="text-3xs text-muted-foreground block">الحالات المرصودة:</span>
                      <strong className="text-xs font-bold text-destructive font-mono">
                        {rule.flaggedCount} حالات
                      </strong>
                    </div>
                  </div>

                  {/* Analysis Limitations Alert */}
                  <div className="text-2xs text-muted-foreground leading-relaxed bg-muted/10 p-2.5 rounded-lg border border-border/60">
                    <strong className="text-foreground">حدود التحليل (Scope Limitations):</strong> {rule.analysisLimitations}
                  </div>

                </div>
              </Card>
            ))}
          </div>

        </TabsContent>

        {/* ======================================================================= */}
        {/* TAB 3: CROSS-BRANCH & TREND BENCHMARKING */}
        {/* ======================================================================= */}
        <TabsContent value="cross-branch" className="space-y-6">
          
          <div className="p-6 rounded-2xl border border-border bg-card space-y-2">
            <h3 className="text-base font-bold text-foreground flex items-center gap-2">
              <Building2 className="w-4 h-4 text-primary" />
              المقارنة المعيارية للأنماط الرقابية بين الفروع (Cross-Branch Benchmarking)
            </h3>
            <p className="text-xs text-muted-foreground leading-relaxed">
              تحليل مقارن لمعدلات الاستثناءات، القيود اليدوية، العمليات خارج ساعات الدوام، وتجزئة أوامر الشراء لكشف الفروع ذات المخاطر المرتفعة.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {branchMetrics.map((branch) => {
              const isHighRisk = branch.riskScore >= 50;
              return (
                <Card key={branch.branchCode} className="border-border shadow-xs overflow-hidden">
                  <div className="p-5 space-y-3">
                    
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-2xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                        {branch.branchCode}
                      </span>
                      <Badge
                        variant="outline"
                        className={`text-2xs font-bold ${
                          isHighRisk
                            ? "border-destructive/40 text-destructive bg-destructive/10"
                            : "border-success/40 text-success bg-success/10"
                        }`}
                      >
                        درجة الخطر: {branch.riskScore}/100
                      </Badge>
                    </div>

                    <h4 className="text-sm font-bold text-foreground">
                      {branch.branchName}
                    </h4>

                    <div className="space-y-2 text-xs pt-2 border-t border-border">
                      <div className="flex items-center justify-between text-2xs">
                        <span className="text-muted-foreground">إجمالي المعاملات:</span>
                        <strong className="font-mono text-foreground">{branch.totalTransactions.toLocaleString()}</strong>
                      </div>

                      <div className="flex items-center justify-between text-2xs">
                        <span className="text-muted-foreground">حجم التعاملات المالي:</span>
                        <strong className="font-mono text-foreground">{(branch.totalVolumeSAR / 1000000).toFixed(1)} مليون ر.س</strong>
                      </div>

                      <div className="flex items-center justify-between text-2xs">
                        <span className="text-muted-foreground">معدل الاستثناءات:</span>
                        <strong className={`font-mono font-bold ${isHighRisk ? "text-destructive" : "text-success"}`}>
                          {branch.exceptionsRate}%
                        </strong>
                      </div>

                      <div className="p-2.5 rounded-lg border border-border bg-muted/20 space-y-1 text-3xs">
                        <div className="flex justify-between">
                          <span>العمليات المجزأة:</span>
                          <strong className="font-mono text-foreground">{branch.splitCount}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>خارج ساعات العمل:</span>
                          <strong className="font-mono text-foreground">{branch.offHoursCount}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span>قيود يدوية غير معتادة:</span>
                          <strong className="font-mono text-foreground">{branch.unusualJournalsCount}</strong>
                        </div>
                      </div>
                    </div>

                  </div>
                </Card>
              );
            })}
          </div>

        </TabsContent>

        {/* ======================================================================= */}
        {/* TAB 4: CONNECTED DATA SOURCES & IMPORT */}
        {/* ======================================================================= */}
        <TabsContent value="data-sources" className="space-y-6">
          
          <div className="p-6 rounded-2xl border border-border bg-card flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h3 className="text-base font-bold text-foreground flex items-center gap-2">
                <Database className="w-4 h-4 text-primary" />
                سجل قواعد البيانات ومصادر الاستيراد المصرح بها (Authorized Data Sources)
              </h3>
              <p className="text-xs text-muted-foreground leading-relaxed">
                قواعد البيانات المربوطة والمصرح بالوصول إليها لأغراض التدقيق التحليلي المستمر وفق ميثاق المراجعة وصلاحيات الوصول.
              </p>
            </div>

            <Button
              onClick={() => setIsImportSourceModalOpen(true)}
              size="sm"
              className="gap-2 text-xs bg-primary text-primary-foreground font-bold shadow-xs flex-shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              ربط مصدر بيانات جديد
            </Button>
          </div>

          <div className="space-y-4">
            {dataSources.map((src) => (
              <Card key={src.id} className="border-border shadow-xs overflow-hidden">
                <div className="p-5 md:p-6 space-y-3">
                  
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                        {src.id}
                      </span>
                      <h4 className="text-sm md:text-base font-bold text-foreground">
                        {src.name}
                      </h4>
                    </div>

                    <Badge variant="outline" className="text-2xs font-bold border-success/40 text-success bg-success/10">
                      {src.statusAr}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                    <div>
                      <span className="text-muted-foreground text-2xs block">نوع الربط:</span>
                      <strong className="text-foreground">{src.sourceTypeAr}</strong>
                    </div>

                    <div>
                      <span className="text-muted-foreground text-2xs block">عدد السجلات المستخرجة:</span>
                      <strong className="text-foreground font-mono">{src.recordsCount.toLocaleString()} سجل</strong>
                    </div>

                    <div>
                      <span className="text-muted-foreground text-2xs block">المصرح والمشرف:</span>
                      <strong className="text-foreground">{src.authorizedBy}</strong>
                    </div>
                  </div>

                  {/* Schema fields */}
                  <div className="pt-2">
                    <span className="text-3xs font-bold text-muted-foreground uppercase block mb-1.5">
                      الحقول المستوردة والمربوطة (Schema Fields):
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {src.schemaFields.map((field, idx) => (
                        <span key={idx} className="text-3xs font-mono px-2 py-0.5 rounded-md bg-muted/40 border border-border text-foreground">
                          {field}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>
              </Card>
            ))}
          </div>

        </TabsContent>

        {/* ======================================================================= */}
        {/* TAB 5: BENFORD'S LAW & OUTLIERS LAB */}
        {/* ======================================================================= */}
        <TabsContent value="benford-lab" className="space-y-6">
          
          <Card className="border-border shadow-xs overflow-hidden">
            <CardHeader className="bg-muted/20 border-b border-border p-6 space-y-1">
              <CardTitle className="text-base md:text-lg font-black text-foreground flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-primary" />
                تحليل قانون بنفورد الإحصائي لكشف التلاعب بالأرقام (Benford's Law First-Digit Analysis)
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground leading-relaxed">
                مقارنة التوزيع التكراري للرقم الأول في معاملات الشراء والمدفوعات بالتوزيع اللوغاريتمي الطبيعي (30.1% للرقم 1، 17.6% للرقم 2...). الانحرافات الحادة تدل على احتمالية فبركة معاملات لتفادي سقف الصلاحيات.
              </CardDescription>
            </CardHeader>

            <CardContent className="p-6 space-y-6">
              
              {/* Benford Graph Simulation Bars */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs font-bold text-foreground">
                  <span>توزيع الأرقام من 1 إلى 9 (مقارنة المنحنى الطبيعي مع الواقع الفعلي):</span>
                  <div className="flex items-center gap-3 text-2xs">
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-sm bg-muted-foreground/30" /> المنحنى الطبيعي لبنفورد
                    </span>
                    <span className="flex items-center gap-1">
                      <span className="w-3 h-3 rounded-sm bg-primary" /> الواقع الفعلي لمعاملات الشركة
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-9 gap-2 items-end h-48 p-4 rounded-xl border border-border bg-muted/10 text-center">
                  {[
                    { digit: 1, expected: 30.1, actual: 29.4 },
                    { digit: 2, expected: 17.6, actual: 16.8 },
                    { digit: 3, expected: 12.5, actual: 12.1 },
                    { digit: 4, expected: 9.7, actual: 10.2 },
                    { digit: 5, expected: 7.9, actual: 7.5 },
                    { digit: 6, expected: 6.7, actual: 6.9 },
                    { digit: 7, expected: 5.8, actual: 5.4 },
                    { digit: 8, expected: 5.1, actual: 4.8 },
                    { digit: 9, expected: 4.6, actual: 6.9 }, // Anomaly on digit 9!
                  ].map((bar) => {
                    const isSpike = bar.digit === 9;
                    return (
                      <div key={bar.digit} className="flex flex-col items-center gap-1.5 h-full justify-end">
                        <div className="w-full flex items-end justify-center gap-1 h-36">
                          {/* Expected Bar */}
                          <div
                            style={{ height: `${bar.expected * 2.8}px` }}
                            className="w-3.5 bg-muted-foreground/30 rounded-t-sm"
                            title={`المتوقع: ${bar.expected}%`}
                          />
                          {/* Actual Bar */}
                          <div
                            style={{ height: `${bar.actual * 2.8}px` }}
                            className={`w-3.5 rounded-t-sm ${isSpike ? "bg-destructive" : "bg-primary"}`}
                            title={`الفعلي: ${bar.actual}%`}
                          />
                        </div>
                        <span className={`text-xs font-bold font-mono ${isSpike ? "text-destructive" : "text-foreground"}`}>
                          الرقم {bar.digit}
                        </span>
                        <span className={`text-3xs font-mono ${isSpike ? "text-destructive font-black" : "text-muted-foreground"}`}>
                          {bar.actual}%
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Analytical Insight */}
              <div className="p-4 rounded-xl border border-destructive/30 bg-destructive/5 text-xs leading-relaxed space-y-1">
                <strong className="text-destructive font-bold flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" />
                  تحليل الانحراف الإحصائي للرقم (9):
                </strong>
                <p className="text-foreground/90">
                  لوحظ ارتفاع غير طبيعي في المعاملات التي تبدأ بالرقم 9 بنسبة <span className="font-bold text-destructive">6.9%</span> مقارنة بالنسبة الطبيعية لبنفورد البالغة <span className="font-bold">4.6%</span> بفارق دال إحصائياً (Z-Score = 2.45). وبالتدقيق تبين تركز 18 معاملة شراء بقيم تتراوح بين 95,000 و 99,500 ريال لتفادي سقف اعتماد الـ 100 ألف ريال.
                </p>
              </div>

            </CardContent>
          </Card>

        </TabsContent>

      </Tabs>

      {/* ========================================================================= */}
      {/* 3. DIALOG: HUMAN INVESTIGATION MODAL */}
      {/* ========================================================================= */}
      <Dialog open={!!selectedException} onOpenChange={(open) => !open && setSelectedException(null)}>
        {selectedException && (
          <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto text-right p-6 rounded-2xl bg-card border-border">
            <DialogHeader className="border-b border-border pb-3 text-right">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">
                  {selectedException.transactionRef}
                </span>
                <Badge variant="outline" className="text-xs font-bold">
                  {selectedException.categoryAr}
                </Badge>
              </div>
              <DialogTitle className="text-lg font-black text-foreground mt-2">
                ملف التحقق البشري للمراجع الميداني
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground">
                فحص الدليل، توثيق مبررات المعاملة، وتحديد النتيجة الرقابية النهائية
              </DialogDescription>
            </DialogHeader>

            <div className="space-y-4 py-3 text-xs">
              
              <div className="p-3.5 rounded-xl border border-border bg-muted/20 space-y-1">
                <strong className="text-foreground block">مؤشر الاشتباه الآلي المسجل:</strong>
                <p className="text-muted-foreground leading-relaxed">
                  {selectedException.flagReason}
                </p>
              </div>

              {/* Raw JSON Audit Trail */}
              <div className="p-3 rounded-xl border border-border bg-muted/40 font-mono text-3xs space-y-1 overflow-x-auto">
                <span className="text-3xs font-bold text-primary block">بيانات السجل الأصلية (Raw System Log):</span>
                <pre>{JSON.stringify(selectedException.auditTrailData.originalRecordJson, null, 2)}</pre>
              </div>

              {/* Decision Selector */}
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">
                  قرار المراجع بعد الفحص والتحقق:
                </label>
                <select
                  value={investigationAction}
                  onChange={(e) => setInvestigationAction(e.target.value as FlaggedAuditException["humanReviewStatus"])}
                  className="w-full text-xs h-10 rounded-xl border border-input bg-background px-3 font-semibold text-foreground"
                >
                  <option value="Under Investigation">قيد التحقيق الميداني وطلب إيضاحات إضافية</option>
                  <option value="Cleared by Auditor">تمت التبرئة والفحص (استثناء تشغيلي مبرر ومؤيد رسمياً)</option>
                  <option value="Escalated to 5C Finding">تصعيد المعاملة إلى ملاحظة رقابية خماسية (5C Finding)</option>
                </select>
              </div>

              {/* Auditor Notes Textarea */}
              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">
                  ملاحظات وخلاصة الفحص المستندي الميداني:
                </label>
                <Textarea
                  rows={4}
                  value={investigationNotes}
                  onChange={(e) => setInvestigationNotes(e.target.value)}
                  placeholder="سجل تفاصيل المقابلة مع المسؤول، المستندات التي اطلعت عليها، وما إذا كان استثناءً مشروعاً..."
                  className="text-xs"
                  required
                />
              </div>

            </div>

            <DialogFooter className="border-t border-border pt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setSelectedException(null)}
                className="text-xs"
              >
                إلغاء
              </Button>
              <Button
                onClick={handleSaveInvestigation}
                size="sm"
                className="text-xs font-bold bg-primary text-primary-foreground"
              >
                حفظ نتيجة التحقق وتحديث السجل
              </Button>
            </DialogFooter>
          </DialogContent>
        )}
      </Dialog>

      {/* ========================================================================= */}
      {/* 4. DIALOG: IMPORT DATA SOURCE MODAL */}
      {/* ========================================================================= */}
      <Dialog open={isImportSourceModalOpen} onOpenChange={setIsImportSourceModalOpen}>
        <DialogContent className="max-w-md text-right p-6 rounded-2xl bg-card border-border">
          <DialogHeader className="space-y-1 border-b border-border pb-3 text-right">
            <DialogTitle className="text-base font-black text-foreground">
              استيراد ملف أو ربط مصدر بيانات جديد
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              ربط مباشر مع قواعد البيانات المصرح بها أو استيراد ملفات CSV / Excel
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddDataSourceSubmit} className="space-y-3 py-2 text-xs">
            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">اسم مصدر البيانات:</label>
              <Input
                value={newSrcName}
                onChange={(e) => setNewSrcName(e.target.value)}
                placeholder="مثال: Oracle GL Journal Entries 2026..."
                className="text-xs h-9"
                required
              />
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">نوع المصدر والربط:</label>
              <select
                value={newSrcType}
                onChange={(e) => setNewSrcType(e.target.value as DataImportSource["sourceType"])}
                className="w-full text-xs h-9 rounded-lg border border-input bg-background px-2 text-foreground"
              >
                <option value="FILE_UPLOAD_CSV_EXCEL">استيراد ملف إكسل / CSV يدوي</option>
                <option value="DIRECT_ERP_CONNECTOR">موصل مباشر لنظام ERP (API / JDBC)</option>
                <option value="DATABASE_VIEW">عرض مؤمن لقاعدة البيانات (Secure View)</option>
              </select>
            </div>

            <div>
              <label className="text-2xs font-bold text-foreground block mb-1">المسؤول عن التصريح:</label>
              <Input
                value={newSrcAuth}
                onChange={(e) => setNewSrcAuth(e.target.value)}
                className="text-xs h-9"
                required
              />
            </div>

            <DialogFooter className="border-t border-border pt-3">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setIsImportSourceModalOpen(false)}
                className="text-xs"
              >
                إلغاء
              </Button>
              <Button
                type="submit"
                size="sm"
                className="text-xs font-bold bg-primary text-primary-foreground"
              >
                حفظ وإدراج المصدر في السجل
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>

    </div>
  );
}
