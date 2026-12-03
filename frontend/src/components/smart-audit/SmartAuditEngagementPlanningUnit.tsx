import React, { useState, useMemo } from "react";
import {
  Briefcase,
  FileText,
  FileCheck2,
  Calendar,
  Clock,
  Users,
  Target,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Flame,
  CheckCircle2,
  Workflow,
  Search,
  Filter,
  Printer,
  ChevronDown,
  Layers,
  ArrowRight,
  RefreshCw,
  Plus,
  Eye,
  Check,
  X,
  Send,
  Lock,
  ExternalLink,
  Edit3,
  SlidersHorizontal,
  FolderTree,
  Building2,
  Cpu,
  BadgeAlert,
  HelpCircle,
  UserCheck,
  FileSearch,
  CheckSquare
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
  EngagementElectronicFile,
  EngagementDocumentRecord,
  EngagementDocumentType,
} from "./smart-audit-types";

import {
  INITIAL_ENGAGEMENT_FILES,
  generateEngagementDocuments,
} from "./smart-audit-engagement-mock-data";

export default function SmartAuditEngagementPlanningUnit() {
  const [activeTab, setActiveTab] = useState<string>("engagement-metadata");

  // Files State
  const [engagementFiles, setEngagementFiles] = useState<EngagementElectronicFile[]>(
    INITIAL_ENGAGEMENT_FILES
  );
  const [selectedFileId, setSelectedFileId] = useState<string>(
    INITIAL_ENGAGEMENT_FILES[0]?.id || "eng-file-01"
  );

  // Active Engagement File
  const activeFile = useMemo(() => {
    return (
      engagementFiles.find((f) => f.id === selectedFileId) || engagementFiles[0]
    );
  }, [engagementFiles, selectedFileId]);

  // Documents State (Generated for active engagement)
  const [documents, setDocuments] = useState<EngagementDocumentRecord[]>(() => {
    return generateEngagementDocuments(INITIAL_ENGAGEMENT_FILES[0]);
  });

  const [selectedDocId, setSelectedDocId] = useState<string>(
    documents[0]?.id || ""
  );

  // Modal & Edit State
  const [isEditingMetadata, setIsEditingMetadata] = useState<boolean>(false);
  const [editingMetadataForm, setEditingMetadataForm] = useState<EngagementElectronicFile>(activeFile);
  const [editingDoc, setEditingDoc] = useState<EngagementDocumentRecord | null>(null);
  const [docContentDraft, setDocContentDraft] = useState<string>("");
  const [isNewFileModalOpen, setIsNewFileModalOpen] = useState<boolean>(false);

  // When selected engagement changes, regenerate its documents
  const handleSelectEngagement = (fileId: string) => {
    setSelectedFileId(fileId);
    const targetFile = engagementFiles.find((f) => f.id === fileId) || engagementFiles[0];
    const newDocs = generateEngagementDocuments(targetFile);
    setDocuments(newDocs);
    setSelectedDocId(newDocs[0]?.id || "");
    setEditingMetadataForm(targetFile);
  };

  // Active Document
  const activeDoc = useMemo(() => {
    return documents.find((d) => d.id === selectedDocId) || documents[0];
  }, [documents, selectedDocId]);

  // Save Document Edits
  const handleSaveDocEdits = () => {
    if (!editingDoc) return;
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === editingDoc.id
          ? {
              ...d,
              contentMarkdown: docContentDraft,
              status: "Reviewed",
              reviewDate: new Date().toISOString().split("T")[0],
              reviewedBy: activeFile.leadAuditor,
            }
          : d
      )
    );
    setEditingDoc(null);
  };

  // Electronic Sign-off Document
  const handleSignOffDocument = (docId: string) => {
    setDocuments((prev) =>
      prev.map((d) =>
        d.id === docId
          ? {
              ...d,
              status: "Signed",
              approvedBy: activeFile.supervisor,
              approvalDate: new Date().toISOString().split("T")[0],
              electronicSignature: {
                signerName: activeFile.supervisor,
                role: "رئيس المراجعة التنفيذي CAE",
                signedAt: `${new Date().toISOString().split("T")[0]} 12:00:00`,
                hashDigest: `SHA256-DIGITAL-SIGN-VERIFIED-${Math.floor(100000 + Math.random() * 900000)}`,
              },
            }
          : d
      )
    );
  };

  // Regenerate Document from Engagement Data
  const handleRegenerateDocuments = () => {
    const regenerated = generateEngagementDocuments(activeFile);
    setDocuments(regenerated);
  };

  // Document Type Arabic Names & Badges
  const getDocTypeCategoryBadge = (category: EngagementDocumentRecord["category"]) => {
    switch (category) {
      case "ADMINISTRATIVE":
        return <Badge variant="outline" className="border-primary/30 text-primary bg-primary/5 text-3xs font-bold">إداري واعتماد</Badge>;
      case "PLANNING":
        return <Badge variant="outline" className="border-info/30 text-info bg-info/5 text-3xs font-bold">تخطيط ومسح</Badge>;
      case "FIELDWORK_DESIGN":
      default:
        return <Badge variant="outline" className="border-warning/30 text-warning bg-warning/5 text-3xs font-bold">برنامج وتصميم</Badge>;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HERO HEADER: ENGAGEMENT INITIATION & PLANNING BINDER */}
      {/* ========================================================================= */}
      <Card className="border-border bg-gradient-to-r from-card via-card to-primary/5 shadow-xs overflow-hidden">
        <CardHeader className="p-6 md:p-8 border-b border-border space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="outline" className="px-3.5 py-1 text-xs font-bold rounded-full border-primary/30 bg-primary/5 text-primary flex items-center gap-2">
              <Briefcase className="w-3.5 h-3.5 text-primary" />
              الوحدة الثامنة: بدء المهمة والتخطيط التفصيلي (Electronic Audit Binder)
            </Badge>
            <span className="text-xs font-mono text-muted-foreground">Engagement Initiation & Digital Binder Unit</span>
          </div>

          <CardTitle className="text-2xl md:text-3xl font-black text-foreground leading-tight">
            الملف الإلكتروني المستقل للمهمة الرقابية وأتمتة مستندات البدء والتخطيط
          </CardTitle>

          <CardDescription className="text-xs md:text-sm text-muted-foreground leading-relaxed max-w-4xl">
            القلب التشغيلي الميداني للمنصة: إدارة الملف الإلكتروني المستقل لكل مهمة من التكليف وحتى الإغلاق، مستوفياً <strong>البيانات الـ 17 الأساسية للمهمة</strong>، والتوليد الآلي لـ <strong>12 وثيقة وإجراءً رقابياً معتمداً</strong>، مع المراجعة والتعديل والاعتماد والتوقيع الإلكتروني الرقمي المشفر.
          </CardDescription>

          {/* Engagement Selector & Quick Switcher */}
          <div className="p-4 rounded-xl border border-border bg-card/60 space-y-3 pt-3">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <div className="space-y-1">
                <span className="text-2xs font-bold text-muted-foreground block">
                  الملف الإلكتروني النشط للمهمة (Active Audit Binder):
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {engagementFiles.map((file) => (
                    <Button
                      key={file.id}
                      size="sm"
                      variant={selectedFileId === file.id ? "default" : "outline"}
                      onClick={() => handleSelectEngagement(file.id)}
                      className="text-xs h-9 rounded-xl font-bold gap-1.5"
                    >
                      <span className="font-mono text-2xs">{file.engagementCode}</span>
                      <span className="line-clamp-1 max-w-[200px]">{file.engagementTitle}</span>
                    </Button>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleRegenerateDocuments}
                  className="h-9 text-xs gap-1.5 rounded-xl border-border"
                  title="إعادة إنشاء كافة المستندات الـ 12 من بيانات المهمة المحدثة"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  إعادة التوليد التلقائي للوثائق
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => window.print()}
                  className="h-9 text-xs gap-1.5 rounded-xl border-border"
                >
                  <Printer className="w-3.5 h-3.5" />
                  طباعة ملف المهمة
                </Button>
              </div>
            </div>

            {/* Quick Metrics of Active Engagement */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-3 border-t border-border">
              <div className="p-2.5 rounded-lg border border-border bg-card">
                <span className="text-2xs text-muted-foreground block">رقم المهمة</span>
                <strong className="text-foreground text-xs font-mono font-bold">{activeFile.engagementCode}</strong>
              </div>
              <div className="p-2.5 rounded-lg border border-border bg-card">
                <span className="text-2xs text-muted-foreground block">المرحلة الحالية</span>
                <strong className="text-primary text-xs font-bold">{activeFile.currentPhase}</strong>
              </div>
              <div className="p-2.5 rounded-lg border border-border bg-card">
                <span className="text-2xs text-muted-foreground block">المراجع المسؤول</span>
                <strong className="text-foreground text-xs line-clamp-1">{activeFile.leadAuditor}</strong>
              </div>
              <div className="p-2.5 rounded-lg border border-border bg-card">
                <span className="text-2xs text-muted-foreground block">الساعات المعتمدة</span>
                <strong className="text-foreground text-xs font-mono">{activeFile.requiredResources.totalBudgetHours} س</strong>
              </div>
              <div className="p-2.5 rounded-lg border border-border bg-card">
                <span className="text-2xs text-muted-foreground block">الوثائق المؤتمتة</span>
                <strong className="text-foreground text-xs font-mono">{documents.length} وثائق جاهزة</strong>
              </div>
              <div className="p-2.5 rounded-lg border border-success/30 bg-success/5">
                <span className="text-2xs text-success block">نسبة الإنجاز</span>
                <strong className="text-success text-xs font-bold">{activeFile.completionRate}%</strong>
              </div>
            </div>
          </div>
        </CardHeader>

        {/* Navigation Sub-Tabs */}
        <div className="px-6 py-3 bg-muted/20 border-b border-border">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="bg-muted/50 p-1 rounded-xl h-auto flex flex-wrap gap-1">
              
              <TabsTrigger
                value="engagement-metadata"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-3.5 py-2 transition-all flex items-center gap-1.5"
              >
                <FolderTree className="w-3.5 h-3.5" />
                بطاقة بيانات المهمة (الحقول الـ 17)
              </TabsTrigger>

              <TabsTrigger
                value="automated-documents"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-3.5 py-2 transition-all flex items-center gap-1.5"
              >
                <FileText className="w-3.5 h-3.5" />
                المستندات المؤتمتة والاعتماد الإلكتروني (الوثائق الـ 12)
              </TabsTrigger>

              <TabsTrigger
                value="rcm-workprogram"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-3.5 py-2 transition-all flex items-center gap-1.5"
              >
                <Workflow className="w-3.5 h-3.5" />
                مصفوفة RCM وبرنامج المراجعة التفصيلي
              </TabsTrigger>

              <TabsTrigger
                value="opening-pbc"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-3.5 py-2 transition-all flex items-center gap-1.5"
              >
                <FileSearch className="w-3.5 h-3.5" />
                الاجتماع الافتتاحي ومتابعة طلب البيانات (PBC)
              </TabsTrigger>

              <TabsTrigger
                value="milestones-timeline"
                className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground text-xs font-bold rounded-lg px-3.5 py-2 transition-all flex items-center gap-1.5"
              >
                <Clock className="w-3.5 h-3.5" />
                الجدول الزمني ومحطات المهمة
              </TabsTrigger>

            </TabsList>
          </Tabs>
        </div>
      </Card>

      {/* ========================================================================= */}
      {/* 2. SUB-TAB 1: ENGAGEMENT METADATA (17 FIELDS) */}
      {/* ========================================================================= */}
      {activeTab === "engagement-metadata" && (
        <div className="space-y-6">
          
          <Card className="border-border p-6 shadow-xs space-y-6">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="text-sm font-black text-foreground">
                  بطاقة تعريف المهمة وملفها الإلكتروني المستقل (Engagement Master File)
                </h3>
                <p className="text-xs text-muted-foreground">
                  الحقول الـ 17 المعتمدة وفق معايير معهد المدققين الداخليين IIA (المجال الثالث: التخطيط للمهمة):
                </p>
              </div>

              <Badge variant="outline" className="border-primary/30 text-primary text-xs font-mono font-bold">
                {activeFile.engagementCode}
              </Badge>
            </div>

            {/* 17 Fields Structured Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
              
              {/* 1 & 2. Code & Title */}
              <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
                <span className="text-2xs font-bold text-primary block">1 & 2. رقم واسم المهمة:</span>
                <span className="font-mono text-2xs font-bold text-foreground block">{activeFile.engagementCode}</span>
                <strong className="text-foreground block text-sm">{activeFile.engagementTitle}</strong>
              </div>

              {/* 3 & 4. Department & Process */}
              <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
                <span className="text-2xs font-bold text-primary block">3 & 4. الإدارة والعملية محل الفحص:</span>
                <strong className="text-foreground block">{activeFile.department}</strong>
                <p className="text-2xs text-muted-foreground">{activeFile.businessProcess}</p>
              </div>

              {/* 5, 6, 7. Audit Team & Supervisor */}
              <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
                <span className="text-2xs font-bold text-primary block">5، 6، 7. فريق المراجعة والمشرف:</span>
                <div><strong>المراجع المسؤول:</strong> {activeFile.leadAuditor}</div>
                <div><strong>المشرف (CAE):</strong> {activeFile.supervisor}</div>
                <div className="text-2xs text-muted-foreground">
                  <strong>أعضاء الفريق:</strong> {activeFile.teamMembers.join("، ")}
                </div>
              </div>

              {/* 8. Scope Description */}
              <div className="p-4 rounded-xl border border-border bg-card space-y-2 md:col-span-2">
                <span className="text-2xs font-bold text-primary block">8. نطاق المراجعة والحدود الجغرافية:</span>
                <div>
                  <strong className="text-2xs text-foreground block mb-0.5">داخل النطاق (In-Scope):</strong>
                  <ul className="list-disc list-inside text-2xs text-muted-foreground space-y-0.5">
                    {activeFile.scopeDescription.inScope.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong className="text-2xs text-foreground block mb-0.5">خارج النطاق (Out-of-Scope):</strong>
                  <ul className="list-disc list-inside text-2xs text-muted-foreground space-y-0.5">
                    {activeFile.scopeDescription.outOfScope.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
                <div className="text-3xs text-muted-foreground pt-1 border-t border-border">
                  الحدود الجغرافية: {activeFile.scopeDescription.geographicalBoundaries}
                </div>
              </div>

              {/* 9. Objectives */}
              <div className="p-4 rounded-xl border border-border bg-card space-y-2">
                <span className="text-2xs font-bold text-primary block">9. أهداف المهمة الرقابية:</span>
                <ul className="list-disc list-inside text-2xs text-muted-foreground space-y-1">
                  {activeFile.objectives.map((obj, i) => (
                    <li key={i}>{obj}</li>
                  ))}
                </ul>
              </div>

              {/* 10. Period Under Review */}
              <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
                <span className="text-2xs font-bold text-primary block">10. الفترة محل الفحص:</span>
                <strong className="text-foreground block">{activeFile.periodUnderReview.fiscalYear}</strong>
                <div className="text-2xs text-muted-foreground font-mono">
                  من {activeFile.periodUnderReview.startDate} إلى {activeFile.periodUnderReview.endDate}
                </div>
              </div>

              {/* 11. Key Risks */}
              <div className="p-4 rounded-xl border border-border bg-card space-y-2">
                <span className="text-2xs font-bold text-primary block">11. المخاطر الرئيسية محل التركيز:</span>
                <div className="space-y-1.5">
                  {activeFile.keyRisks.map((r, i) => (
                    <div key={i} className="flex items-center justify-between text-2xs p-1.5 rounded-md bg-muted/20">
                      <div>
                        <span className="font-mono font-bold text-primary">{r.riskCode}</span>
                        <p className="text-3xs text-muted-foreground line-clamp-1">{r.title}</p>
                      </div>
                      <Badge variant="outline" className="border-destructive/30 text-destructive text-3xs">
                        {r.rating}
                      </Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* 12. Required Resources */}
              <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
                <span className="text-2xs font-bold text-primary block">12. الموارد المطلوبة والساعات:</span>
                <div className="text-2xs text-foreground">
                  <strong>إجمالي الساعات:</strong> {activeFile.requiredResources.totalBudgetHours} س (رئيس الفريق: {activeFile.requiredResources.leadHours} س، الأعضاء: {activeFile.requiredResources.staffHours} س)
                </div>
                <div className="text-3xs text-muted-foreground">
                  <strong>الأدوات والأنظمة:</strong> {activeFile.requiredResources.softwareTools.join("، ")}
                </div>
              </div>

              {/* 13. Timeline */}
              <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
                <span className="text-2xs font-bold text-primary block">13. تاريخ البدء والانتهاء:</span>
                <div className="text-2xs">
                  <div><strong>البدء المخطط:</strong> {activeFile.timeline.plannedKickoffDate}</div>
                  <div><strong>مسودة التقرير:</strong> {activeFile.timeline.draftReportDate}</div>
                  <div><strong>الإغلاق المخطط:</strong> {activeFile.timeline.plannedClosingDate}</div>
                </div>
              </div>

              {/* 14. Interviewees */}
              <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
                <span className="text-2xs font-bold text-primary block">14. الجهات التي ستتم مقابلتها:</span>
                <div className="space-y-1 text-2xs">
                  {activeFile.interviewees.map((int, i) => (
                    <div key={i} className="flex items-center justify-between">
                      <span className="text-foreground">{int.name} ({int.role})</span>
                      <Badge variant="outline" className="text-3xs border-border">{int.status}</Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* 15. Required Systems & Data */}
              <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
                <span className="text-2xs font-bold text-primary block">15. الأنظمة والبيانات المطلوبة:</span>
                <div className="space-y-1 text-2xs">
                  {activeFile.requiredSystemsAndData.map((sys, i) => (
                    <div key={i} className="border-b border-border pb-1">
                      <strong className="text-foreground block">{sys.systemName}</strong>
                      <span className="text-3xs text-muted-foreground">{sys.dataSetDescription}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 16. Evaluation Criteria */}
              <div className="p-4 rounded-xl border border-border bg-card space-y-1.5 md:col-span-2">
                <span className="text-2xs font-bold text-primary block">16. معايير التقييم والسياسات المرجعية:</span>
                <div className="space-y-1.5 text-2xs">
                  {activeFile.evaluationCriteria.map((c, i) => (
                    <div key={i} className="flex items-start justify-between gap-2 border-b border-border pb-1">
                      <div>
                        <strong className="text-foreground block">{c.ruleOrStandard}</strong>
                        <span className="text-3xs text-muted-foreground">{c.mandatoryReference}</span>
                      </div>
                      <Badge variant="outline" className="border-border text-3xs">{c.issuingAuthority}</Badge>
                    </div>
                  ))}
                </div>
              </div>

              {/* 17. Required Approvals */}
              <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
                <span className="text-2xs font-bold text-primary block">17. الموافقات اللازمة والاعتمادات:</span>
                <div className="space-y-1.5 text-2xs">
                  {activeFile.requiredApprovals.map((appr, i) => (
                    <div key={i} className="p-2 rounded-lg bg-muted/20 space-y-0.5">
                      <div className="flex items-center justify-between">
                        <strong className="text-foreground">{appr.approverName}</strong>
                        <Badge variant="outline" className="border-success/30 text-success bg-success/5 text-3xs">{appr.status}</Badge>
                      </div>
                      <span className="text-3xs text-muted-foreground block">{appr.approvalType}</span>
                      <span className="font-mono text-3xs text-primary block truncate">{appr.signatureHash}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </Card>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 3. SUB-TAB 2: AUTOMATED 12 DOCUMENTS & ELECTRONIC SIGN-OFF */}
      {/* ========================================================================= */}
      {activeTab === "automated-documents" && (
        <div className="space-y-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left 4 Cols: Document Drawer / Index */}
            <div className="lg:col-span-4 space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold text-foreground">
                  المستندات والإجراءات المؤتمتة ({documents.length} وثائق)
                </h4>
                <Badge variant="outline" className="border-primary/30 text-primary text-3xs font-bold">
                  توليد آلي مبرمج
                </Badge>
              </div>

              <div className="space-y-2 max-h-[750px] overflow-y-auto no-scrollbar">
                {documents.map((doc, idx) => {
                  const isSelected = selectedDocId === doc.id;
                  return (
                    <div
                      key={doc.id}
                      onClick={() => setSelectedDocId(doc.id)}
                      className={`p-3 rounded-xl border text-right cursor-pointer transition-all space-y-1.5 ${
                        isSelected
                          ? "border-primary bg-primary/10 shadow-sm ring-1 ring-primary/40"
                          : "border-border bg-card/60 hover:bg-muted/30"
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-mono text-3xs font-bold text-muted-foreground">
                          {idx + 1}. {doc.docNumber}
                        </span>
                        {getDocTypeCategoryBadge(doc.category)}
                      </div>

                      <h5 className="text-xs font-bold text-foreground line-clamp-1">
                        {doc.titleAr}
                      </h5>

                      <div className="flex items-center justify-between text-3xs pt-1 border-t border-border">
                        <Badge
                          variant="outline"
                          className={`text-3xs ${
                            doc.status === "Signed"
                              ? "border-success/30 text-success bg-success/10 font-bold"
                              : doc.status === "Approved"
                              ? "border-primary/30 text-primary bg-primary/10"
                              : "border-border text-muted-foreground"
                          }`}
                        >
                          {doc.status === "Signed" ? "موقع إلكترونياً ✓" : doc.status}
                        </Badge>
                        <span className="text-muted-foreground">{doc.preparedDate}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right 8 Cols: Document Reader / Editor & Sign-off */}
            <div className="lg:col-span-8 space-y-4">
              
              <Card className="border-border p-6 shadow-xs space-y-4">
                
                {/* Document Top Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-3">
                  <div>
                    <span className="font-mono text-2xs font-bold text-primary block">
                      {activeDoc.docNumber} • النسخة: {activeDoc.version}
                    </span>
                    <h3 className="text-base font-black text-foreground">
                      {activeDoc.titleAr}
                    </h3>
                    <span className="text-2xs text-muted-foreground font-mono">
                      {activeDoc.titleEn}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingDoc(activeDoc);
                        setDocContentDraft(activeDoc.contentMarkdown);
                      }}
                      className="text-xs h-8 gap-1 border-border"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      تعديل النص
                    </Button>

                    {activeDoc.status !== "Signed" && (
                      <Button
                        size="sm"
                        onClick={() => handleSignOffDocument(activeDoc.id)}
                        className="text-xs h-8 font-bold bg-primary text-primary-foreground gap-1"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        توقيع واعتماد إلكتروني
                      </Button>
                    )}

                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => window.print()}
                      className="text-xs h-8 border-border"
                      title="طباعة هذه الوثيقة"
                    >
                      <Printer className="w-3.5 h-3.5" />
                    </Button>
                  </div>
                </div>

                {/* Formatted Document Content Preview */}
                <div className="p-6 rounded-xl border border-border bg-card/40 space-y-4 text-xs font-sans leading-relaxed text-foreground whitespace-pre-wrap selection:bg-primary/20">
                  {activeDoc.contentMarkdown}
                </div>

                {/* Electronic Signature Box */}
                {activeDoc.electronicSignature && (
                  <div className="p-4 rounded-xl border border-success/30 bg-success/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-1.5 text-success font-bold">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>معتمد وموقع إلكترونياً (Cryptographic Digital Seal Verified)</span>
                      </div>
                      <p className="text-2xs text-muted-foreground">
                        الموقع: <strong>{activeDoc.electronicSignature.signerName}</strong> ({activeDoc.electronicSignature.role})
                      </p>
                      <span className="text-3xs text-muted-foreground font-mono block">
                        ختم البصمة الرقمية: {activeDoc.electronicSignature.hashDigest}
                      </span>
                    </div>

                    <div className="text-2xs font-mono text-muted-foreground">
                      توقيت الاعتماد: {activeDoc.electronicSignature.signedAt}
                    </div>
                  </div>
                )}

              </Card>

            </div>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 4. SUB-TAB 3: RCM MATRIX & DETAILED AUDIT WORK PROGRAM */}
      {/* ========================================================================= */}
      {activeTab === "rcm-workprogram" && (
        <div className="space-y-6">
          
          <Card className="border-border p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <Workflow className="w-4 h-4 text-primary" />
                  مصفوفة المخاطر والضوابط RCM وبرنامج العمل الميداني للمهمة
                </h3>
                <p className="text-xs text-muted-foreground">
                  ربط خطوات العملية بالمخاطر المحددة، الضوابط الرقابية، أساليب الفحص، وعينات التدقيق:
                </p>
              </div>

              <Badge variant="outline" className="border-primary/30 text-primary text-xs">
                مربوط بأوراق العمل WP-01 إلى WP-04
              </Badge>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="bg-muted/40 border-b border-border text-muted-foreground font-bold text-right">
                    <th className="p-3">رقم الخطوة</th>
                    <th className="p-3">الهدف الرقابي والنشاط</th>
                    <th className="p-3">الخطر المحتمل المرتبط</th>
                    <th className="p-3">الضابط الرقابي المطبق</th>
                    <th className="p-3 text-center">نوع وطبيعة الضابط</th>
                    <th className="p-3">إجراء الاختبار الميداني المعتمد</th>
                    <th className="p-3 text-center">العينة</th>
                    <th className="p-3 text-center">ورقة العمل</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  <tr className="hover:bg-muted/20">
                    <td className="p-3 align-top font-mono font-bold text-primary">1.1</td>
                    <td className="p-3 align-top font-bold text-foreground">التحقق من عدم تجزئة أوامر الشراء</td>
                    <td className="p-3 align-top text-muted-foreground">تجزئة أوامر الشراء للالتفاف على صلاحيات لجنة المناقصات</td>
                    <td className="p-3 align-top text-foreground">سياسة طرح مناقصة للمبالغ فوق 100 ألف ريال واشتراط 3 عروض</td>
                    <td className="p-3 align-top text-center">
                      <Badge variant="outline" className="text-3xs border-border">مانع / يدوي</Badge>
                    </td>
                    <td className="p-3 align-top text-muted-foreground">فحص تحليلي تراكمي لكافة أوامر الشراء الصادرة لنفس المورد خلال 60 يوماً</td>
                    <td className="p-3 align-top text-center font-mono">60 معاملة</td>
                    <td className="p-3 align-top text-center font-mono text-primary font-bold">WP-P2P-02</td>
                  </tr>

                  <tr className="hover:bg-muted/20">
                    <td className="p-3 align-top font-mono font-bold text-primary">1.2</td>
                    <td className="p-3 align-top font-bold text-foreground">التحقق من صحة المطابقة الثلاثية الآلية</td>
                    <td className="p-3 align-top text-muted-foreground">صرف مبالغ مالية عن بضائع أو خدمات لم يتم استلامها</td>
                    <td className="p-3 align-top text-foreground">ضابط آلي وقائي في ERP يمنع الصرف إلا بتطابق PO-GRN-INV</td>
                    <td className="p-3 align-top text-center">
                      <Badge variant="outline" className="text-3xs border-primary/30 text-primary">مانع / آلي</Badge>
                    </td>
                    <td className="p-3 align-top text-muted-foreground">إعادة تنفيذ آلي واختبار ثغرة الاستثناء اليدوي (Override Flag)</td>
                    <td className="p-3 align-top text-center font-mono">45 معاملة</td>
                    <td className="p-3 align-top text-center font-mono text-primary font-bold">WP-P2P-01</td>
                  </tr>

                  <tr className="hover:bg-muted/20">
                    <td className="p-3 align-top font-mono font-bold text-primary">1.3</td>
                    <td className="p-3 align-top font-bold text-foreground">فحص عروض الأسعار وعدالة الترسية</td>
                    <td className="p-3 align-top text-muted-foreground">شراء مواد بأسعار مرتفعة عن سعر السوق وتواطؤ الترسية</td>
                    <td className="p-3 align-top text-foreground">اشتراط 3 عروض أسعار مغلقة واعتماد لجنة المشتريات</td>
                    <td className="p-3 align-top text-center">
                      <Badge variant="outline" className="text-3xs border-border">كاشف / يدوي</Badge>
                    </td>
                    <td className="p-3 align-top text-muted-foreground">فحص مستندي لعروض الأسعار ومقارنتها مع الأسعار المرجعية</td>
                    <td className="p-3 align-top text-center font-mono">30 معاملة</td>
                    <td className="p-3 align-top text-center font-mono text-primary font-bold">WP-P2P-03</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 5. SUB-TAB 4: OPENING MEETING & PBC INFORMATION REQUEST TRACKER */}
      {/* ========================================================================= */}
      {activeTab === "opening-pbc" && (
        <div className="space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Opening Meeting Details Card */}
            <Card className="border-border p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  محضر وتعهدات الاجتماع الافتتاحي (Opening Meeting)
                </h3>
                <Badge variant="outline" className="border-success/30 text-success bg-success/5 text-2xs">
                  منعقد وموقع ✓
                </Badge>
              </div>

              <div className="space-y-2 text-xs">
                <div><strong>التاريخ:</strong> {activeFile.timeline.plannedKickoffDate}</div>
                <div><strong>المكان:</strong> قاعة الاجتماعات الرئيسية - قطاع {activeFile.department}</div>
                <div className="pt-2 border-t border-border space-y-1">
                  <strong className="text-foreground block">قائمة حضور قيادات الإدارة:</strong>
                  {activeFile.interviewees.map((int, i) => (
                    <div key={i} className="flex items-center justify-between p-1.5 rounded-md bg-muted/20 text-2xs">
                      <span>{int.name} - {int.role}</span>
                      <span className="text-3xs text-success font-bold">حاضر وموقع</span>
                    </div>
                  ))}
                </div>
              </div>
            </Card>

            {/* PBC Request List Tracker */}
            <Card className="border-border p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <FileSearch className="w-4 h-4 text-primary" />
                  متابعة تسليم البيانات والملفات المطلوبة (PBC Tracker)
                </h3>
                <Badge variant="outline" className="border-border text-2xs">
                  {activeFile.requiredSystemsAndData.filter((s) => s.status === "Provided").length} من {activeFile.requiredSystemsAndData.length} مستلم
                </Badge>
              </div>

              <div className="space-y-2 text-xs">
                {activeFile.requiredSystemsAndData.map((sys, idx) => (
                  <div key={idx} className="p-3 rounded-xl border border-border bg-card/60 space-y-1">
                    <div className="flex items-center justify-between">
                      <strong className="text-foreground text-2xs">{sys.systemName}</strong>
                      <Badge variant="outline" className="border-success/30 text-success bg-success/5 text-3xs">
                        {sys.status}
                      </Badge>
                    </div>
                    <p className="text-3xs text-muted-foreground">{sys.dataSetDescription}</p>
                    <span className="text-3xs text-primary block">الصلاحية: {sys.accessMethod}</span>
                  </div>
                ))}
              </div>
            </Card>

          </div>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 6. SUB-TAB 5: ENGAGEMENT MILESTONES & TIMELINE */}
      {/* ========================================================================= */}
      {activeTab === "milestones-timeline" && (
        <div className="space-y-6">
          
          <Card className="border-border p-6 shadow-xs space-y-4">
            <div className="flex items-center justify-between border-b border-border pb-3">
              <div>
                <h3 className="text-sm font-bold text-foreground flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary" />
                  المحطات الزمنية لدورة المهمة الرقابية (Engagement Lifecycle Milestones)
                </h3>
                <p className="text-xs text-muted-foreground">
                  تتبع التقدم الفعلي مقابل المخطط من بدء التكليف وحتى التقرير النهائي والإغلاق:
                </p>
              </div>

              <Badge variant="outline" className="border-primary/30 text-primary text-xs font-mono font-bold">
                {activeFile.completionRate}% مكتمل
              </Badge>
            </div>

            <Progress value={activeFile.completionRate} className="h-2.5" />

            {/* 6 Lifecycle Steps Visual */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 pt-3">
              
              <div className="p-3 rounded-xl border border-success/30 bg-success/5 space-y-1">
                <span className="text-3xs font-bold text-success block">المحطة 1 (مكتملة ✓)</span>
                <strong className="text-xs text-foreground block">التكليف والإشعار</strong>
                <span className="text-3xs text-muted-foreground block">{activeFile.timeline.plannedKickoffDate}</span>
              </div>

              <div className="p-3 rounded-xl border border-success/30 bg-success/5 space-y-1">
                <span className="text-3xs font-bold text-success block">المحطة 2 (مكتملة ✓)</span>
                <strong className="text-xs text-foreground block">الاجتماع الافتتاحي و PBC</strong>
                <span className="text-3xs text-muted-foreground block">8 يناير 2026</span>
              </div>

              <div className="p-3 rounded-xl border border-primary/30 bg-primary/5 space-y-1">
                <span className="text-3xs font-bold text-primary block">المحطة 3 (قيد الفحص ⏳)</span>
                <strong className="text-xs text-foreground block">الفحص الميداني واختبار RCM</strong>
                <span className="text-3xs text-muted-foreground block">23 يناير - 12 فبراير</span>
              </div>

              <div className="p-3 rounded-xl border border-border bg-card/60 space-y-1">
                <span className="text-3xs font-bold text-muted-foreground block">المحطة 4 (مجدولة)</span>
                <strong className="text-xs text-foreground block">الاجتماع الختامي (Exit)</strong>
                <span className="text-3xs text-muted-foreground block">18 فبراير 2026</span>
              </div>

              <div className="p-3 rounded-xl border border-border bg-card/60 space-y-1">
                <span className="text-3xs font-bold text-muted-foreground block">المحطة 5 (مجدولة)</span>
                <strong className="text-xs text-foreground block">مسودة التقرير والردود</strong>
                <span className="text-3xs text-muted-foreground block">{activeFile.timeline.draftReportDate}</span>
              </div>

              <div className="p-3 rounded-xl border border-border bg-card/60 space-y-1">
                <span className="text-3xs font-bold text-muted-foreground block">المحطة 6 (مجدولة)</span>
                <strong className="text-xs text-foreground block">التقرير النهائي والإغلاق</strong>
                <span className="text-3xs text-muted-foreground block">{activeFile.timeline.plannedClosingDate}</span>
              </div>

            </div>
          </Card>

        </div>
      )}

      {/* ========================================================================= */}
      {/* 7. DIALOG: EDIT DOCUMENT TEXT CONTENT */}
      {/* ========================================================================= */}
      <Dialog open={!!editingDoc} onOpenChange={(open) => !open && setEditingDoc(null)}>
        <DialogContent className="max-w-3xl text-right p-6 rounded-2xl bg-card border-border">
          {editingDoc && (
            <div className="space-y-4">
              <DialogHeader className="space-y-1 border-b border-border pb-3 text-right">
                <span className="font-mono text-2xs font-bold text-primary px-2 py-0.5 rounded-md bg-primary/10 w-fit">
                  {editingDoc.docNumber}
                </span>
                <DialogTitle className="text-base font-black text-foreground">
                  تعديل نص وثيقة: {editingDoc.titleAr}
                </DialogTitle>
                <DialogDescription className="text-xs text-muted-foreground">
                  يمكنك مراجعة وتعديل محتوى الوثيقة وفق مقتضيات المهمة الميدانية
                </DialogDescription>
              </DialogHeader>

              <div>
                <label className="text-2xs font-bold text-foreground block mb-1">
                  محتوى الوثيقة (Markdown):
                </label>
                <Textarea
                  rows={14}
                  value={docContentDraft}
                  onChange={(e) => setDocContentDraft(e.target.value)}
                  className="text-xs font-mono leading-relaxed"
                />
              </div>

              <DialogFooter className="border-t border-border pt-3">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setEditingDoc(null)}
                  className="text-xs"
                >
                  إلغاء
                </Button>
                <Button
                  onClick={handleSaveDocEdits}
                  className="text-xs font-bold bg-primary text-primary-foreground"
                >
                  حفظ التعديلات
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>

    </div>
  );
}
