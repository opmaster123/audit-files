import React, { useState } from "react";
import {
  FileCheck2,
  Users,
  Calendar,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Scale,
  ShieldCheck,
  Lock,
  Unlock,
  Archive,
  FileText,
  Building2,
  Layers,
  ArrowRight,
  Plus,
  Send,
  Eye,
  Check,
  X,
  FileSpreadsheet,
  AlertOctagon,
  HelpCircle,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  FileSignature,
  FileBadge,
  ShieldAlert,
  Hash,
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
  DialogDescription,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import {
  EngagementClosureLifecycleRecord,
  AuditMeetingRecord,
  AuditMeetingType,
  PreliminaryFindingDiscussionItem,
  EngagementClosureRequirementItem,
} from "./smart-audit-types";
import { INITIAL_ENGAGEMENT_CLOSURES } from "./smart-audit-closure-mock-data";

export default function SmartAuditEngagementClosureUnit() {
  const [engagements, setEngagements] = useState<EngagementClosureLifecycleRecord[]>(INITIAL_ENGAGEMENT_CLOSURES);
  const [selectedEngId, setSelectedEngId] = useState<string>(engagements[0]?.id || "");
  const [activeSubTab, setActiveSubTab] = useState<string>("meetings");

  // New Meeting Dialog
  const [isNewMeetingOpen, setIsNewMeetingOpen] = useState(false);
  const [newMeetingType, setNewMeetingType] = useState<AuditMeetingType>("OPENING_MEETING");
  const [newMeetingTitle, setNewMeetingTitle] = useState("");
  const [newMeetingDate, setNewMeetingDate] = useState(new Date().toISOString().split("T")[0]);
  const [newMeetingLocation, setNewMeetingLocation] = useState("قاعة الاجتماعات الرئيسية / MS Teams");
  const [newMeetingDiscussion, setNewMeetingDiscussion] = useState("");
  const [newMeetingAttendees, setNewMeetingAttendees] = useState("أ. عصام النجار (CFO), د. سلمان الدوسري (CAE)");

  // Exception Dialog
  const [isExceptionDialogOpen, setIsExceptionDialogOpen] = useState(false);
  const [selectedReqId, setSelectedReqId] = useState<string>("");
  const [exceptionJustification, setExceptionJustification] = useState("");
  const [exceptionApprover, setExceptionApprover] = useState("د. سلمان الدوسري (رئيس لجنة المراجعة / CAE)");

  // Supervisory Sign-Off Dialog
  const [isSupervisorSignOffOpen, setIsSupervisorSignOffOpen] = useState(false);
  const [supervisorNotesInput, setSupervisorNotesInput] = useState("");

  const activeEngagement = engagements.find((e) => e.id === selectedEngId) || engagements[0];

  // Handlers
  const handleCreateMeeting = () => {
    if (!newMeetingTitle.trim() || !activeEngagement) return;
    const newMeeting: AuditMeetingRecord = {
      id: `meet-${Date.now()}`,
      engagementId: activeEngagement.engagementId,
      meetingType: newMeetingType,
      meetingTypeAr:
        newMeetingType === "OPENING_MEETING"
          ? "الاجتماع الافتتاحي (Opening Meeting)"
          : newMeetingType === "STATUS_PROGRESS_MEETING"
          ? "اجتماع متابعة سير الفحص (Progress Meeting)"
          : newMeetingType === "PRELIMINARY_FINDINGS_MEET"
          ? "مناقشة الملاحظات الأولية (Preliminary Findings)"
          : "الاجتماع الختامي (Exit / Closing Conference)",
      title: newMeetingTitle,
      date: newMeetingDate,
      locationOrPlatform: newMeetingLocation,
      leadFacilitator: "رئيس فريق الفحص",
      attendees: newMeetingAttendees.split(",").map((name, idx) => ({
        name: name.trim(),
        role: "ممثل الإدارة / عضو فريق المراجعة",
        department: "المعنية",
        attended: true,
        isExternalAuditee: idx === 0,
      })),
      agendaTopics: ["استعراض سير المهمة", "مناقشة النقاط الميدانية"],
      keyDiscussionPoints: newMeetingDiscussion || "تمت مناقشة بنود جدول الأعمال والاتفاق على الخطوات القادمة.",
      agreedActions: ["توثيق المحضر واعتماده رسمياً"],
      minutesSignedOff: true,
      minutesSignOffDate: newMeetingDate,
      meetingMinutesFileRef: `MIN-${Date.now().toString().slice(-4)}.pdf`,
    };

    const updated = engagements.map((eng) => {
      if (eng.id === activeEngagement.id) {
        return {
          ...eng,
          meetings: [...eng.meetings, newMeeting],
        };
      }
      return eng;
    });
    setEngagements(updated);
    setIsNewMeetingOpen(false);
    setNewMeetingTitle("");
    setNewMeetingDiscussion("");
  };

  const handleGrantException = () => {
    if (!exceptionJustification.trim() || !activeEngagement || !selectedReqId) return;

    const updated = engagements.map((eng) => {
      if (eng.id === activeEngagement.id) {
        const updatedReqs = eng.closureRequirements.map((r) => {
          if (r.id === selectedReqId) {
            return {
              ...r,
              hasDocumentedException: true,
              isSatisfied: true, // يعتبر مستوفى بموجب استثناء معتمد
              documentedExceptionDetails: {
                justification: exceptionJustification,
                approvedBy: exceptionApprover,
                approvalRole: "الرئيس التنفيذي للمراجعة / موافقة رئيس لجنة المراجعة",
                approvalDate: new Date().toISOString().split("T")[0],
              },
            };
          }
          return r;
        });

        // Re-check if all requirements are now satisfied
        const allSatisfied = updatedReqs.every((r) => r.isSatisfied);
        return {
          ...eng,
          closureRequirements: updatedReqs,
          isClosurePermitted: allSatisfied,
          closureBlockedReason: allSatisfied ? undefined : eng.closureBlockedReason,
        };
      }
      return eng;
    });

    setEngagements(updated);
    setIsExceptionDialogOpen(false);
    setExceptionJustification("");
  };

  const handleSupervisorSignOff = () => {
    if (!activeEngagement) return;
    const updated = engagements.map((eng) => {
      if (eng.id === activeEngagement.id) {
        const updatedReqs = eng.closureRequirements.map((r) => {
          if (r.code === "REQ-WP-SIGN") {
            return {
              ...r,
              isSatisfied: true,
              verifiedBy: "د. سلمان الدوسري (CAE)",
              verificationDate: new Date().toISOString().split("T")[0],
            };
          }
          return r;
        });

        const allSatisfied = updatedReqs.every((r) => r.isSatisfied);

        return {
          ...eng,
          workpaperReview: {
            ...eng.workpaperReview,
            supervisorSignOff: true,
            supervisorNotes: supervisorNotesInput || eng.workpaperReview.supervisorNotes,
            reviewDate: new Date().toISOString().split("T")[0],
          },
          closureRequirements: updatedReqs,
          isClosurePermitted: allSatisfied,
          closureBlockedReason: allSatisfied ? undefined : eng.closureBlockedReason,
        };
      }
      return eng;
    });

    setEngagements(updated);
    setIsSupervisorSignOffOpen(false);
  };

  const handleFinalCloseAndArchive = () => {
    if (!activeEngagement || !activeEngagement.isClosurePermitted) return;
    const updated = engagements.map((eng) => {
      if (eng.id === activeEngagement.id) {
        return {
          ...eng,
          currentPhase: "CLOSED_AND_ARCHIVED" as const,
          currentPhaseAr: "مغلقة ومؤرشفة رقمياً (WORM Compliant)",
          progressPercentage: 100,
          archivingPackage: eng.archivingPackage || {
            archiveId: `ARCH-${eng.engagementRef}-WORM`,
            archiveDate: new Date().toISOString().split("T")[0],
            totalWorkingPapersArchived: 18,
            totalEvidenceFilesArchived: 45,
            storageFormat: "WORM_COMPLIANT_HASHED" as const,
            retentionPeriodYears: 10,
            digitalCertificateHash: "sha256-a1b2c3d4e5f67890123456789abcdef0123456789abcdef0123456789abcdef",
            archivedBy: "أمين الأرشيف الرقمي المعتمد",
            isLockedAgainstAlteration: true,
          },
        };
      }
      return eng;
    });
    setEngagements(updated);
  };

  return (
    <div className="space-y-6 text-foreground font-sans text-right" dir="rtl">
      {/* HEADER SECTION */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-border pb-5">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-primary/10 text-primary">
              <FileSignature className="w-6 h-6" />
            </span>
            <div>
              <h2 className="text-xl md:text-2xl font-bold tracking-tight">
                الاجتماعات والمناقشات وحوكمة إغلاق المهمة والأرشفة
              </h2>
              <p className="text-xs md:text-sm text-muted-foreground mt-0.5">
                مسار موثق من الاجتماع الافتتاحي ومناقشة الملاحظات إلى مراجعة المشرف، إعداد التقرير، والأرشفة الرقمية المشفرة
              </p>
            </div>
          </div>
        </div>

        {/* ENGAGEMENT SELECTOR */}
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs font-bold text-muted-foreground">المهمة النشطة:</span>
          <Select value={selectedEngId} onValueChange={setSelectedEngId}>
            <SelectTrigger className="w-[300px] text-xs font-bold bg-card border-border">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {engagements.map((eng) => (
                <SelectItem key={eng.id} value={eng.id}>
                  {eng.engagementRef} - {eng.engagementTitle}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* PHASE PROGRESS STEPPER */}
      <Card className="bg-card border-border shadow-xs">
        <CardContent className="p-4">
          <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="font-mono text-xs text-primary border-primary/30">
                {activeEngagement.engagementRef}
              </Badge>
              <h3 className="font-bold text-sm text-foreground">{activeEngagement.engagementTitle}</h3>
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-primary/10 text-primary border-primary/20 text-xs font-bold">
                المرحلة: {activeEngagement.currentPhaseAr}
              </Badge>
              <Badge variant="secondary" className="font-mono text-xs">
                الإنجاز: {activeEngagement.progressPercentage}%
              </Badge>
            </div>
          </div>

          {/* PIPELINE BAR */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 text-center text-xs pt-2">
            {[
              { id: "s1", label: "١. الافتتاحي", completed: activeEngagement.meetings.some((m) => m.meetingType === "OPENING_MEETING") },
              { id: "s2", label: "٢. المتابعة", completed: activeEngagement.meetings.some((m) => m.meetingType === "STATUS_PROGRESS_MEETING") },
              { id: "s3", label: "٣. مسودة الملاحظات", completed: activeEngagement.preliminaryDiscussions.length > 0 },
              { id: "s4", label: "٤. الختامي (Exit)", completed: activeEngagement.meetings.some((m) => m.meetingType === "EXIT_CLOSING_MEETING") },
              { id: "s5", label: "٥. مراجعة المشرف", completed: activeEngagement.workpaperReview.supervisorSignOff },
              { id: "s6", label: "٦. اعتماد التقرير", completed: !!activeEngagement.finalReport?.isReportFinalized },
              { id: "s7", label: "٧. الإغلاق والأرشفة", completed: activeEngagement.currentPhase === "CLOSED_AND_ARCHIVED" },
            ].map((step, idx) => (
              <div
                key={step.id}
                className={`p-2.5 rounded-xl border flex flex-col items-center justify-center gap-1 transition-all ${
                  step.completed
                    ? "bg-success/10 border-success/30 text-success font-bold"
                    : "bg-muted/40 border-border text-muted-foreground"
                }`}
              >
                <div className="flex items-center gap-1">
                  {step.completed ? <CheckCircle2 className="w-3.5 h-3.5" /> : <Clock className="w-3.5 h-3.5" />}
                  <span className="text-[11px]">{step.label}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* STRICT GATEKEEPER BANNER */}
      {activeEngagement.isClosurePermitted ? (
        <div className="bg-success/10 border border-success/30 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-lg bg-success/20 text-success">
              <Unlock className="w-5 h-5" />
            </span>
            <div>
              <span className="font-bold text-success text-sm block">
                مكتمل المتطلبات - إغلاق المهمة متاح نظامياً:
              </span>
              <span className="text-muted-foreground">
                تم استيفاء كافة المتطلبات الإلزامية (أوراق العمل، محاضر الاجتماعات، التقرير النهائي، واعتماد المشرف والـ CAE).
              </span>
            </div>
          </div>
          {activeEngagement.currentPhase !== "CLOSED_AND_ARCHIVED" ? (
            <Button
              size="sm"
              onClick={handleFinalCloseAndArchive}
              className="bg-success text-success-foreground hover:bg-success/90 font-bold text-xs gap-1.5 shrink-0"
            >
              <Archive className="w-4 h-4" />
              تنفيذ الإغلاق النهائي وتوليد ختم الأرشفة WORM
            </Button>
          ) : (
            <Badge className="bg-success/20 text-success border-success/30 text-xs font-bold gap-1 py-1">
              <Check className="w-3.5 h-3.5" />
              مهمة مقفلة ومؤرشفة نظامياً
            </Badge>
          )}
        </div>
      ) : (
        <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-lg bg-destructive/20 text-destructive">
              <Lock className="w-5 h-5" />
            </span>
            <div>
              <span className="font-bold text-destructive text-sm block">
                قفل إغلاق المهمة مفعل (Gatekeeper Restricted):
              </span>
              <span className="text-muted-foreground leading-relaxed">
                {activeEngagement.closureBlockedReason}
              </span>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setActiveSubTab("gatekeeper")}
            className="border-destructive/30 text-destructive hover:bg-destructive/10 font-bold text-xs gap-1.5 shrink-0"
          >
            <ShieldAlert className="w-4 h-4" />
            استعراض النواقص وتوثيق الاستثناءات
          </Button>
        </div>
      )}

      {/* SUB-TABS */}
      <Tabs value={activeSubTab} onValueChange={setActiveSubTab} className="space-y-4">
        <TabsList className="bg-card border border-border p-1 rounded-xl grid grid-cols-2 sm:grid-cols-5 max-w-4xl h-auto gap-1">
          <TabsTrigger value="meetings" className="text-xs font-bold py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            سجل ومحاضر الاجتماعات
          </TabsTrigger>
          <TabsTrigger value="discussions" className="text-xs font-bold py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            مناقشة الملاحظات والاتفاق/الاختلاف
          </TabsTrigger>
          <TabsTrigger value="supervisory" className="text-xs font-bold py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            مراجعة المشرف واعتماد النتائج
          </TabsTrigger>
          <TabsTrigger value="report_archive" className="text-xs font-bold py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            التقرير النهائي والأرشفة المشفرة
          </TabsTrigger>
          <TabsTrigger value="gatekeeper" className="text-xs font-bold py-2 data-[state=active]:bg-primary/15 data-[state=active]:text-primary">
            محرك شروط الإغلاق والاستثناءات
          </TabsTrigger>
        </TabsList>

        {/* ========================================================================================= */}
        {/* TAB 1: MEETINGS & MINUTES */}
        {/* ========================================================================================= */}
        <TabsContent value="meetings" className="space-y-4">
          <div className="flex items-center justify-between bg-card border border-border p-3.5 rounded-xl">
            <div>
              <h3 className="font-bold text-sm text-foreground">سجل الاجتماعات والمناقشات الرسمية للمهمة</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                توثيق الاجتماعات الافتتاحية، المتابعة الدورية، ومحاضر الاجتماع الختامي وتواقيع الحضور
              </p>
            </div>
            <Button
              size="sm"
              onClick={() => setIsNewMeetingOpen(true)}
              className="bg-primary text-primary-foreground font-bold text-xs gap-1.5 shadow-sm"
            >
              <Plus className="w-4 h-4" />
              توثيق اجتماع جديد
            </Button>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {activeEngagement.meetings.map((meeting) => (
              <Card key={meeting.id} className="bg-card border-border shadow-xs">
                <CardHeader className="p-4 border-b border-border/60">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="p-1.5 rounded-lg bg-primary/10 text-primary">
                        <Users className="w-4 h-4" />
                      </span>
                      <div>
                        <Badge variant="outline" className="text-[10px] border-primary/20 bg-primary/5 text-primary mb-1">
                          {meeting.meetingTypeAr}
                        </Badge>
                        <CardTitle className="text-sm font-bold text-foreground">{meeting.title}</CardTitle>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
                      <span>{meeting.date}</span>
                      <span>•</span>
                      <span>{meeting.locationOrPlatform}</span>
                      {meeting.minutesSignedOff ? (
                        <Badge className="bg-success/15 text-success border-success/30 text-[10px] font-bold gap-1">
                          <CheckCircle2 className="w-3 h-3" /> محضر معتمد
                        </Badge>
                      ) : (
                        <Badge className="bg-warning/15 text-warning border-warning/30 text-[10px] font-bold gap-1">
                          <Clock className="w-3 h-3" /> بانتظار التوقيع
                        </Badge>
                      )}
                    </div>
                  </div>
                </CardHeader>

                <CardContent className="p-4 space-y-3 text-xs">
                  <div>
                    <span className="font-bold text-foreground block mb-1">المشاركون والحضور:</span>
                    <div className="flex flex-wrap gap-2">
                      {meeting.attendees.map((att, idx) => (
                        <Badge
                          key={idx}
                          variant="secondary"
                          className={`text-[11px] gap-1 ${
                            att.isExternalAuditee ? "bg-warning/10 text-foreground border border-warning/20" : "bg-muted text-muted-foreground"
                          }`}
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                          {att.name} ({att.role})
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="font-bold text-foreground block mb-1">أبرز النقاشات ومخرجات الاجتماع:</span>
                    <p className="text-muted-foreground leading-relaxed bg-muted/40 p-2.5 rounded-lg border border-border">
                      {meeting.keyDiscussionPoints}
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-border">
                    <div>
                      <span className="font-bold text-foreground block mb-1 text-[11px]">الإجراءات المتفق عليها:</span>
                      <ul className="list-disc list-inside space-y-0.5 text-muted-foreground text-[11px]">
                        {meeting.agreedActions.map((act, idx) => (
                          <li key={idx}>{act}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="text-left sm:text-right">
                      <span className="font-bold text-foreground block mb-1 text-[11px]">ملف المحضر المعتمد:</span>
                      <span className="font-mono text-primary text-[11px] font-semibold bg-primary/5 px-2 py-1 rounded border border-primary/20 inline-block">
                        {meeting.meetingMinutesFileRef || "جاري إرفاق المحضر الموقع"}
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ========================================================================================= */}
        {/* TAB 2: PRELIMINARY DISCUSSIONS & DISPUTES */}
        {/* ========================================================================================= */}
        <TabsContent value="discussions" className="space-y-4">
          <div className="bg-card border border-border p-3.5 rounded-xl">
            <h3 className="font-bold text-sm text-foreground">مناقشة الملاحظات الأولية وتوثيق نقاط الاتفاق والاختلاف</h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              عرض الملاحظات مع مالكي العمليات وتوثيق التوافق أو الخلاف المهني بشفافية دون المساس بنتيجة المراجع
            </p>
          </div>

          <div className="space-y-3">
            {activeEngagement.preliminaryDiscussions.map((disc) => (
              <Card key={disc.id} className="bg-card border-border shadow-xs">
                <CardHeader className="p-4 border-b border-border/60 flex flex-row items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="font-mono text-xs text-primary border-primary/30">
                      {disc.findingRef}
                    </Badge>
                    <CardTitle className="text-sm font-bold text-foreground">{disc.title}</CardTitle>
                  </div>

                  <Badge
                    className={
                      disc.managementInitialStance === "AGREED"
                        ? "bg-success/15 text-success border-success/30 font-bold"
                        : disc.managementInitialStance === "PARTIALLY_AGREED"
                        ? "bg-warning/15 text-warning border-warning/30 font-bold"
                        : "bg-destructive/15 text-destructive border-destructive/30 font-bold gap-1"
                    }
                  >
                    {disc.managementInitialStance === "DISAGREED" && <Scale className="w-3 h-3" />}
                    {disc.managementInitialStanceAr}
                  </Badge>
                </CardHeader>

                <CardContent className="p-4 space-y-3 text-xs">
                  <div>
                    <span className="font-bold text-foreground block mb-0.5">ملخص المناقشة الميدانية:</span>
                    <p className="text-muted-foreground leading-relaxed">{disc.discussionSummary}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-border">
                    <div className="p-2.5 rounded-lg bg-success/5 border border-success/20">
                      <span className="font-bold text-success block mb-0.5 flex items-center gap-1">
                        <Check className="w-3.5 h-3.5" />
                        نقاط الاتفاق المشترك:
                      </span>
                      <p className="text-foreground text-xs leading-relaxed">{disc.pointsOfAgreement}</p>
                    </div>

                    <div className="p-2.5 rounded-lg bg-destructive/5 border border-destructive/20">
                      <span className="font-bold text-destructive block mb-0.5 flex items-center gap-1">
                        <Scale className="w-3.5 h-3.5" />
                        نقاط الاختلاف المهني والمبررات:
                      </span>
                      <p className="text-foreground text-xs leading-relaxed">{disc.pointsOfDisagreement}</p>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
                    <span>مواعيد تنفيذ الإجراءات المتفق عليها: <strong className="text-foreground">{disc.agreedActionDeadlines}</strong></span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        {/* ========================================================================================= */}
        {/* TAB 3: WORKPAPERS REVIEW & SUPERVISOR SIGN-OFF */}
        {/* ========================================================================================= */}
        <TabsContent value="supervisory" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            {/* CHECKLIST */}
            <Card className="lg:col-span-2 bg-card border-border shadow-xs">
              <CardHeader className="p-4 border-b border-border/60">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <FileCheck2 className="w-4 h-4 text-primary" />
                  مصفوفة التحقق من اكتمال وجودة أوراق العمل (Quality Checklist)
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  فحص التزام أوراق العمل بمعايير IIA المهنية قبل توقيع المشرف
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 space-y-3 text-xs">
                {[
                  {
                    label: "اكتمال تنفيذ كافة إجراءات الاختبارات المحددة في برنامج المراجعة",
                    checked: activeEngagement.workpaperReview.allTestsExecuted,
                  },
                  {
                    label: "توثيق حجم المجتمع وأسلوب اختيار العينات والنسب الإحصائية",
                    checked: activeEngagement.workpaperReview.samplesAdequatelyDocumented,
                  },
                  {
                    label: "ربط الأدلة الثبوتية بالإشارات المرجعية المتقاطعة (Cross-referencing)",
                    checked: activeEngagement.workpaperReview.evidenceCrossReferenced,
                  },
                  {
                    label: "معالجة وإغلاق كافة استفسارات وملاحظات المراجعة الإشرافية السابقة",
                    checked: activeEngagement.workpaperReview.supervisoryReviewNotesAddressed,
                  },
                  {
                    label: "فحص كافة الانحرافات والاستثناءات وتصنيف أسبابها الجذرية",
                    checked: activeEngagement.workpaperReview.allExceptionsInvestigated,
                  },
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between p-2.5 rounded-lg bg-muted/40 border border-border"
                  >
                    <span className="font-medium text-foreground">{item.label}</span>
                    {item.checked ? (
                      <Badge className="bg-success/15 text-success border-success/30 font-bold gap-1 text-[10px]">
                        <Check className="w-3 h-3" /> مستوفى
                      </Badge>
                    ) : (
                      <Badge className="bg-destructive/15 text-destructive border-destructive/30 font-bold gap-1 text-[10px]">
                        <X className="w-3 h-3" /> معلق
                      </Badge>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* SUPERVISOR MEMO & SIGN-OFF */}
            <Card className="bg-card border-border shadow-xs">
              <CardHeader className="p-4 border-b border-border/60">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <FileBadge className="w-4 h-4 text-primary" />
                  مذكرة وتوقيع المشرف (Supervisor Sign-off)
                </CardTitle>
              </CardHeader>
              <CardContent className="p-4 space-y-3 text-xs">
                <div>
                  <span className="text-muted-foreground block text-[11px] mb-0.5">المشرف المسؤول:</span>
                  <strong className="text-foreground">{activeEngagement.supervisor}</strong>
                </div>

                <div>
                  <span className="text-muted-foreground block text-[11px] mb-0.5">ملاحظات التدقيق الإشرافي:</span>
                  <p className="text-muted-foreground bg-muted/40 p-2.5 rounded-lg border border-border leading-relaxed">
                    {activeEngagement.workpaperReview.supervisorNotes}
                  </p>
                </div>

                <div className="pt-2 border-t border-border">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-muted-foreground">حالة الاعتماد:</span>
                    {activeEngagement.workpaperReview.supervisorSignOff ? (
                      <Badge className="bg-success/15 text-success border-success/30 font-bold gap-1">
                        <CheckCircle2 className="w-3.5 h-3.5" /> معتمد رسمياً
                      </Badge>
                    ) : (
                      <Badge className="bg-warning/15 text-warning border-warning/30 font-bold gap-1">
                        <Clock className="w-3.5 h-3.5" /> بانتظار التوقيع
                      </Badge>
                    )}
                  </div>
                  {activeEngagement.workpaperReview.supervisorSignOff && (
                    <div className="text-[11px] text-muted-foreground">
                      تاريخ التوقيع: <span className="font-mono">{activeEngagement.workpaperReview.reviewDate}</span>
                    </div>
                  )}
                </div>

                {!activeEngagement.workpaperReview.supervisorSignOff && (
                  <Button
                    size="sm"
                    onClick={() => {
                      setSupervisorNotesInput(activeEngagement.workpaperReview.supervisorNotes);
                      setIsSupervisorSignOffOpen(true);
                    }}
                    className="w-full bg-primary text-primary-foreground font-bold text-xs gap-1.5 mt-2"
                  >
                    <FileSignature className="w-4 h-4" />
                    توقيع واعتماد أوراق العمل كمشرف
                  </Button>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ========================================================================================= */}
        {/* TAB 4: FINAL REPORT & ENCRYPTED ARCHIVE */}
        {/* ========================================================================================= */}
        <TabsContent value="report_archive" className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {/* FINAL REPORT SUMMARY */}
            <Card className="bg-card border-border shadow-xs">
              <CardHeader className="p-4 border-b border-border/60 flex flex-row items-center justify-between">
                <div>
                  <Badge variant="outline" className="text-[10px] font-mono text-primary mb-1">
                    {activeEngagement.finalReport?.reportNumber || "REP-DRAFT"}
                  </Badge>
                  <CardTitle className="text-sm font-bold text-foreground">التقرير النهائي المعتمد</CardTitle>
                </div>
                {activeEngagement.finalReport?.isReportFinalized ? (
                  <Badge className="bg-success/15 text-success border-success/30 font-bold">معتمد من CAE</Badge>
                ) : (
                  <Badge className="bg-warning/15 text-warning border-warning/30 font-bold">مسودة قيد المراجعة</Badge>
                )}
              </CardHeader>
              <CardContent className="p-4 space-y-3 text-xs">
                <div>
                  <span className="font-bold text-foreground block mb-0.5">التصنيف العام لبيئة الرقابة الداخلية:</span>
                  <Badge className="bg-destructive/15 text-destructive border-destructive/30 font-bold text-xs py-1">
                    {activeEngagement.finalReport?.overallRatingAr}
                  </Badge>
                </div>

                <div>
                  <span className="font-bold text-foreground block mb-1">الملخص التنفيذي (Executive Summary):</span>
                  <p className="text-muted-foreground leading-relaxed bg-muted/40 p-3 rounded-lg border border-border">
                    {activeEngagement.finalReport?.executiveSummary || "جاري صياغة الملخص التنفيذي وعرضه على CAE."}
                  </p>
                </div>

                <div className="grid grid-cols-4 gap-2 pt-2 border-t border-border text-center font-mono text-xs">
                  <div className="p-2 rounded bg-destructive/10 text-destructive">
                    <span className="block font-black text-sm">{activeEngagement.finalReport?.criticalFindingsCount || 0}</span>
                    <span className="text-[10px]">حرجة</span>
                  </div>
                  <div className="p-2 rounded bg-warning/10 text-warning">
                    <span className="block font-black text-sm">{activeEngagement.finalReport?.highFindingsCount || 0}</span>
                    <span className="text-[10px]">عالية</span>
                  </div>
                  <div className="p-2 rounded bg-info/10 text-info">
                    <span className="block font-black text-sm">{activeEngagement.finalReport?.mediumFindingsCount || 0}</span>
                    <span className="text-[10px]">متوسطة</span>
                  </div>
                  <div className="p-2 rounded bg-muted text-muted-foreground">
                    <span className="block font-black text-sm">{activeEngagement.finalReport?.lowFindingsCount || 0}</span>
                    <span className="text-[10px]">منخفضة</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>المعتمد: <strong>{activeEngagement.finalReport?.caeApprovedBy}</strong></span>
                  <span>التاريخ: <span className="font-mono">{activeEngagement.finalReport?.caeApprovalDate}</span></span>
                </div>
              </CardContent>
            </Card>

            {/* WORM ARCHIVE PACKAGE */}
            <Card className="bg-card border-border shadow-xs">
              <CardHeader className="p-4 border-b border-border/60">
                <CardTitle className="text-sm font-bold flex items-center gap-2">
                  <Archive className="w-4 h-4 text-primary" />
                  حزمة الأرشفة الرقمية المشفرة (WORM Digital Vault)
                </CardTitle>
                <CardDescription className="text-xs text-muted-foreground">
                  تجميد المستندات والأدلة وفق تقنية (Write Once Read Many) لمنع التعديل اللاحق
                </CardDescription>
              </CardHeader>
              <CardContent className="p-4 space-y-3 text-xs">
                {activeEngagement.archivingPackage ? (
                  <div className="space-y-3">
                    <div className="p-3 rounded-lg bg-primary/5 border border-primary/20 space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-foreground">رمز الحزمة الأرشيفية:</span>
                        <Badge variant="outline" className="font-mono text-primary font-bold">
                          {activeEngagement.archivingPackage.archiveId}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-muted-foreground">
                        <span>أوراق العمل المؤرشفة:</span>
                        <strong className="text-foreground">{activeEngagement.archivingPackage.totalWorkingPapersArchived} ورقة عمل</strong>
                      </div>
                      <div className="flex items-center justify-between text-muted-foreground">
                        <span>الأدلة الرقمية المرتبطة:</span>
                        <strong className="text-foreground">{activeEngagement.archivingPackage.totalEvidenceFilesArchived} ملف إثبات</strong>
                      </div>
                      <div className="flex items-center justify-between text-muted-foreground">
                        <span>فترة الحفظ الإلزامية:</span>
                        <strong className="text-foreground">{activeEngagement.archivingPackage.retentionPeriodYears} سنوات نظامية</strong>
                      </div>
                    </div>

                    <div>
                      <span className="font-bold text-foreground block mb-1 text-[11px] flex items-center gap-1">
                        <Hash className="w-3.5 h-3.5 text-primary" />
                        الختم الرقمي المشفر (Digital Integrity Hash):
                      </span>
                      <p className="font-mono text-[10px] break-all bg-muted p-2 rounded border border-border text-foreground">
                        {activeEngagement.archivingPackage.digitalCertificateHash}
                      </p>
                    </div>

                    <div className="p-2.5 rounded-lg bg-success/10 border border-success/30 flex items-center gap-2 text-success font-bold text-xs">
                      <Lock className="w-4 h-4" />
                      الحزمة مقفلة ومحمية ضد الحذف أو التعديل بأي صلاحية تنفيذية
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center text-muted-foreground space-y-2">
                    <Lock className="w-8 h-8 mx-auto text-muted-foreground/60" />
                    <p className="font-bold text-foreground">الأرشيف الرقمي غير مفعل بعد لهذه المهمة</p>
                    <p className="text-[11px]">يتم توليد الختم الرقمي وتجميد الملفات تلقائياً عند استيفاء متطلبات الإغلاق الإلزامي.</p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* ========================================================================================= */}
        {/* TAB 5: CLOSURE GATEKEEPER & EXCEPTIONS */}
        {/* ========================================================================================= */}
        <TabsContent value="gatekeeper" className="space-y-4">
          <div className="bg-card border border-border p-3.5 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-sm text-foreground">محرك تدقيق متطلبات الإغلاق الإلزامية وإدارة الاستثناءات</h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                حظر إغلاق أي مهمة مراجعة قبل استيفاء شروط الجودة أو توثيق الاستثناء بموافقة معتمدة من لجنة المراجعة
              </p>
            </div>
            <Badge className="bg-primary/10 text-primary border-primary/20 text-xs font-bold">
              معيار IIA 2440 & 2450
            </Badge>
          </div>

          <div className="grid grid-cols-1 gap-2.5">
            {activeEngagement.closureRequirements.map((req) => (
              <div
                key={req.id}
                className={`p-3.5 rounded-xl border flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs transition-all ${
                  req.isSatisfied
                    ? "bg-card border-border hover:border-success/40"
                    : "bg-destructive/5 border-destructive/20"
                }`}
              >
                <div className="flex items-start gap-2.5">
                  <span className={`p-1.5 rounded-lg shrink-0 mt-0.5 ${req.isSatisfied ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"}`}>
                    {req.isSatisfied ? <CheckCircle2 className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                  </span>
                  <div>
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono font-bold text-[10px] text-muted-foreground">{req.code}</span>
                      <span className="font-bold text-foreground text-xs">{req.title}</span>
                      {req.hasDocumentedException && (
                        <Badge className="bg-warning/15 text-warning border-warning/30 text-[10px] font-bold">
                          استثناء معتمد رسمياً
                        </Badge>
                      )}
                    </div>

                    {req.hasDocumentedException && req.documentedExceptionDetails && (
                      <div className="mt-1.5 p-2 rounded bg-muted/60 text-[11px] text-muted-foreground border border-border">
                        <strong>مبرر الاستثناء: </strong>{req.documentedExceptionDetails.justification}
                        <span className="block mt-0.5">
                          المعتمد: {req.documentedExceptionDetails.approvedBy} ({req.documentedExceptionDetails.approvalDate})
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 self-end md:self-center">
                  {req.isSatisfied ? (
                    <Badge className="bg-success/15 text-success border-success/30 font-bold text-[10px] gap-1">
                      <Check className="w-3 h-3" /> مستوفى نظامياً
                    </Badge>
                  ) : (
                    <>
                      <Badge className="bg-destructive/15 text-destructive border-destructive/30 font-bold text-[10px] gap-1">
                        <X className="w-3 h-3" /> إلزامي غير مكتمل
                      </Badge>
                      {req.exceptionAllowed && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => {
                            setSelectedReqId(req.id);
                            setIsExceptionDialogOpen(true);
                          }}
                          className="text-xs h-7 border-warning/40 text-warning hover:bg-warning/10 font-bold gap-1"
                        >
                          توثيق استثناء معتمد
                        </Button>
                      )}
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>

      {/* ========================================================================================= */}
      {/* DIALOG 1: NEW MEETING */}
      {/* ========================================================================================= */}
      <Dialog open={isNewMeetingOpen} onOpenChange={setIsNewMeetingOpen}>
        <DialogContent className="max-w-xl max-h-[85vh] overflow-y-auto text-right font-sans" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" />
              توثيق اجتماع جديد ومحضر رسمي
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              المهمة: {activeEngagement.engagementTitle}
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2 text-xs">
            <div>
              <label className="font-bold block mb-1">نوع الاجتماع *</label>
              <Select value={newMeetingType} onValueChange={(v: AuditMeetingType) => setNewMeetingType(v)}>
                <SelectTrigger className="text-xs">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="OPENING_MEETING">الاجتماع الافتتاحي (Opening Meeting)</SelectItem>
                  <SelectItem value="STATUS_PROGRESS_MEETING">اجتماع متابعة سير الفحص (Progress Meeting)</SelectItem>
                  <SelectItem value="PRELIMINARY_FINDINGS_MEET">مناقشة الملاحظات الأولية (Preliminary Findings)</SelectItem>
                  <SelectItem value="EXIT_CLOSING_MEETING">الاجتماع الختامي (Exit / Closing Conference)</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="font-bold block mb-1">عنوان الاجتماع *</label>
              <Input
                value={newMeetingTitle}
                onChange={(e) => setNewMeetingTitle(e.target.value)}
                placeholder="مثال: الاجتماع الختامي ومناقشة مسودة التقرير..."
                className="text-xs"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="font-bold block mb-1">تاريخ الاجتماع *</label>
                <Input
                  type="date"
                  value={newMeetingDate}
                  onChange={(e) => setNewMeetingDate(e.target.value)}
                  className="text-xs"
                />
              </div>
              <div>
                <label className="font-bold block mb-1">المكان / المنصة *</label>
                <Input
                  value={newMeetingLocation}
                  onChange={(e) => setNewMeetingLocation(e.target.value)}
                  className="text-xs"
                />
              </div>
            </div>

            <div>
              <label className="font-bold block mb-1">قائمة الحضور والمشاركين *</label>
              <Input
                value={newMeetingAttendees}
                onChange={(e) => setNewMeetingAttendees(e.target.value)}
                placeholder="افصل بفاصلة بين الأسماء والمناصب"
                className="text-xs"
              />
            </div>

            <div>
              <label className="font-bold block mb-1">مخرجات ونقاط النقاش الرئيسية *</label>
              <Textarea
                value={newMeetingDiscussion}
                onChange={(e) => setNewMeetingDiscussion(e.target.value)}
                placeholder="أبرز ما تم تداوله والقرارات المتفق عليها..."
                rows={3}
                className="text-xs"
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" size="sm" onClick={() => setIsNewMeetingOpen(false)}>
              إلغاء
            </Button>
            <Button size="sm" className="bg-primary text-primary-foreground font-bold" onClick={handleCreateMeeting}>
              حفظ وتوثيق المحضر
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========================================================================================= */}
      {/* DIALOG 2: DOCUMENT EXCEPTION */}
      {/* ========================================================================================= */}
      <Dialog open={isExceptionDialogOpen} onOpenChange={setIsExceptionDialogOpen}>
        <DialogContent className="max-w-lg max-h-[85vh] overflow-y-auto text-right font-sans" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2 text-warning">
              <ShieldAlert className="w-5 h-5 text-warning" />
              توثيق استثناء معتمد لمتطلب إغلاق إلزامي
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              لا يُسمح بتجاوز المتطلب إلا بمبرر تشغيلي موثق وموافقة معتمدة من السلطة المختصة
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2 text-xs">
            <div>
              <label className="font-bold block mb-1">المبررات المهنية والتشغيلية للاستثناء *</label>
              <Textarea
                value={exceptionJustification}
                onChange={(e) => setExceptionJustification(e.target.value)}
                placeholder="صف بالتفصيل مبررات تجاوز هذا المتطلب والضوابط البديلة المطبقة..."
                rows={3}
                className="text-xs"
              />
            </div>

            <div>
              <label className="font-bold block mb-1">المسؤول المعتمد للاستثناء *</label>
              <Input
                value={exceptionApprover}
                onChange={(e) => setExceptionApprover(e.target.value)}
                className="text-xs"
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" size="sm" onClick={() => setIsExceptionDialogOpen(false)}>
              إلغاء
            </Button>
            <Button size="sm" className="bg-warning text-warning-foreground font-bold" onClick={handleGrantException}>
              اعتماد الاستثناء وتحديث القفل
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* ========================================================================================= */}
      {/* DIALOG 3: SUPERVISOR SIGN-OFF */}
      {/* ========================================================================================= */}
      <Dialog open={isSupervisorSignOffOpen} onOpenChange={setIsSupervisorSignOffOpen}>
        <DialogContent className="max-w-md text-right font-sans" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-base font-bold flex items-center gap-2">
              <FileSignature className="w-5 h-5 text-primary" />
              توقيع المشرف واعتماد جودة أوراق العمل
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              التأكيد على استيفاء كافة الاختبارات والعينات والإشارات المرجعية
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-3 py-2 text-xs">
            <div>
              <label className="font-bold block mb-1">مذكرة المشرف الرقابية *</label>
              <Textarea
                value={supervisorNotesInput}
                onChange={(e) => setSupervisorNotesInput(e.target.value)}
                rows={3}
                className="text-xs"
                placeholder="أشهد بأن أوراق العمل قد تمت مراجعتها ومطابقتها للمعايير الدولية..."
              />
            </div>
          </div>

          <DialogFooter className="gap-2 sm:gap-0">
            <Button variant="outline" size="sm" onClick={() => setIsSupervisorSignOffOpen(false)}>
              إلغاء
            </Button>
            <Button size="sm" className="bg-primary text-primary-foreground font-bold" onClick={handleSupervisorSignOff}>
              تأكيد التوقيع الإشرافي الرسمي
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
