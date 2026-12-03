import React, { useState } from "react";
import {
  FileCheck2,
  AlertTriangle,
  Clock,
  CheckCircle2,
  Calendar,
  Building2,
  User,
  Filter,
  Eye,
  Check,
  X,
  ShieldCheck,
  AlertOctagon,
  ArrowRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { Finding5C } from "./smart-audit-types";
import SmartAuditCentralFindingsRegister from "./SmartAuditCentralFindingsRegister";
import SmartAuditRemediationGovernanceSuite from "./SmartAuditRemediationGovernanceSuite";

interface SmartAuditRemediationTrackerProps {
  findings: Finding5C[];
  onVerifyFinding: (findingId: string, notes: string) => void;
}

export default function SmartAuditRemediationTracker({
  findings,
  onVerifyFinding,
}: SmartAuditRemediationTrackerProps) {
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [severityFilter, setSeverityFilter] = useState<string>("ALL");
  const [selectedFinding, setSelectedFinding] = useState<Finding5C | null>(null);
  const [verificationNotes, setVerificationNotes] = useState("");

  const filteredFindings = findings.filter((f) => {
    const matchesStatus =
      statusFilter === "ALL"
        ? true
        : statusFilter === "OPEN"
        ? f.status !== "Closed Verified"
        : f.status === statusFilter;

    const matchesSeverity = severityFilter === "ALL" ? true : f.severity === severityFilter;

    return matchesStatus && matchesSeverity;
  });

  const openCount = findings.filter((f) => f.status !== "Closed Verified").length;
  const overdueCount = findings.filter((f) => f.status === "Overdue" || f.agingDays > 60).length;
  const verifiedCount = findings.filter((f) => f.status === "Closed Verified").length;

  const handleOpenVerifyModal = (finding: Finding5C) => {
    setSelectedFinding(finding);
    setVerificationNotes(
      "تم التحقق من فحص عينة لاحقة والتأكد من تطبيق الضابط الآلي وتصحيح السبب الجذري بنجاح."
    );
  };

  const handleConfirmVerification = () => {
    if (!selectedFinding) return;
    onVerifyFinding(selectedFinding.id, verificationNotes);
    setSelectedFinding(null);
  };

  const [activeMode, setActiveMode] = useState<"remediation_suite" | "central_register" | "action_cards">("remediation_suite");

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      
      {/* MODE TOGGLE TABS */}
      <div className="flex items-center justify-between flex-wrap gap-3 border-b border-border pb-4">
        <div className="flex items-center gap-1.5 bg-card border border-border p-1 rounded-xl flex-wrap">
          <Button
            size="sm"
            variant={activeMode === "remediation_suite" ? "default" : "ghost"}
            onClick={() => setActiveMode("remediation_suite")}
            className="text-xs font-bold gap-1.5 h-8"
          >
            <ShieldCheck className="w-3.5 h-3.5 text-primary" />
            منظومة خطط المعالجة والتحقق المستقل (16 وظيفة)
          </Button>
          <Button
            size="sm"
            variant={activeMode === "central_register" ? "default" : "ghost"}
            onClick={() => setActiveMode("central_register")}
            className="text-xs font-bold gap-1.5 h-8"
          >
            <FileCheck2 className="w-3.5 h-3.5" />
            السجل المركزي للملاحظات (15 عنصراً)
          </Button>
          <Button
            size="sm"
            variant={activeMode === "action_cards" ? "default" : "ghost"}
            onClick={() => setActiveMode("action_cards")}
            className="text-xs font-bold gap-1.5 h-8"
          >
            <Clock className="w-3.5 h-3.5" />
            بطاقات التقادم السريع (Aging Tracker)
          </Button>
        </div>
        
        <Badge variant="outline" className="text-xs font-mono border-border">
          {findings.length} ملاحظات في المتابعة
        </Badge>
      </div>

      {activeMode === "remediation_suite" ? (
        <SmartAuditRemediationGovernanceSuite />
      ) : activeMode === "central_register" ? (
        <SmartAuditCentralFindingsRegister />
      ) : (
        <div className="space-y-8">
          {/* ========================================================================= */}
          {/* 1. HEADER & KPI CARDS */}
          {/* ========================================================================= */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl border border-border bg-card">
            <div className="space-y-1.5 max-w-2xl">
              <Badge variant="outline" className="text-xs font-bold text-primary border-primary/30 bg-primary/5 flex items-center gap-1.5 w-fit">
                <FileCheck2 className="w-3.5 h-3.5 text-primary" />
                حوكمة ومتابعة الإجراءات التصحيحية (Remediation & Action Tracker)
              </Badge>
              <h2 className="text-xl md:text-2xl font-black text-foreground">
                متابعة إغلاق ملاحظات المراجعة وضمان إزالة الأسباب الجذرية
              </h2>
              <p className="text-xs text-muted-foreground leading-relaxed">
                وفق معايير IIA: الملاحظة لا تُغلق بمجرد تعهد الإدارة أو إرسال بريد إلكتروني، بل تتطلب اختبار تحقق ميداني مستقل من فريق المراجعة.
              </p>
            </div>
          </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="p-4 rounded-xl border border-destructive/30 bg-destructive/5 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-destructive">
            <span>ملاحظات مفتوحة قيد المعالجة</span>
            <AlertOctagon className="w-4 h-4" />
          </div>
          <span className="text-2xl font-black text-destructive">{openCount}</span>
          <p className="text-xs text-destructive/80">
            تتطلب متابعة دورية مع مدراء القطاعات المعنيين
          </p>
        </div>

        <div className="p-4 rounded-xl border border-warning/30 bg-warning/5 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-warning">
            <span>ملاحظات متجاوزة للموعد المستهدف (Aging &gt; 60 يوم)</span>
            <Clock className="w-4 h-4" />
          </div>
          <span className="text-2xl font-black text-warning">{overdueCount}</span>
          <p className="text-xs text-warning/80">
            مدرجة في بند التصعيد المباشر للجنة المراجعة
          </p>
        </div>

        <div className="p-4 rounded-xl border border-success/30 bg-success/5 space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-success">
            <span>ملاحظات مغلقة بعد التحقق الميداني</span>
            <ShieldCheck className="w-4 h-4" />
          </div>
          <span className="text-2xl font-black text-success">{verifiedCount}</span>
          <p className="text-xs text-success/80">
            تم التأكد من معالجة السبب الجذري وعدم تكرار الخلل
          </p>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 2. FILTER BAR */}
      {/* ========================================================================= */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card">
        
        {/* Status Filters */}
        <div className="flex items-center gap-2">
          <Button
            size="sm"
            variant={statusFilter === "ALL" ? "default" : "outline"}
            onClick={() => setStatusFilter("ALL")}
            className="text-xs h-8"
          >
            الكل ({findings.length})
          </Button>
          <Button
            size="sm"
            variant={statusFilter === "OPEN" ? "default" : "outline"}
            onClick={() => setStatusFilter("OPEN")}
            className="text-xs h-8 text-destructive hover:bg-destructive/10"
          >
            المفتوحة فقط ({openCount})
          </Button>
          <Button
            size="sm"
            variant={statusFilter === "Pending Verification" ? "default" : "outline"}
            onClick={() => setStatusFilter("Pending Verification")}
            className="text-xs h-8 text-info hover:bg-info/10"
          >
            بانتظار التحقق ({findings.filter((f) => f.status === "Pending Verification").length})
          </Button>
          <Button
            size="sm"
            variant={statusFilter === "Closed Verified" ? "default" : "outline"}
            onClick={() => setStatusFilter("Closed Verified")}
            className="text-xs h-8 text-success hover:bg-success/10"
          >
            المغلقة ({verifiedCount})
          </Button>
        </div>

        {/* Severity Filter */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground font-semibold">الخطورة:</span>
          {["ALL", "Critical", "High", "Medium"].map((sev) => (
            <Button
              key={sev}
              size="sm"
              variant={severityFilter === sev ? "secondary" : "ghost"}
              onClick={() => setSeverityFilter(sev)}
              className="text-xs h-8 font-semibold"
            >
              {sev === "ALL" ? "الكل" : sev === "Critical" ? "حرجة" : sev === "High" ? "عالية" : "متوسطة"}
            </Button>
          ))}
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 3. FINDINGS LIST WITH 5 C's DRILLDOWN */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        {filteredFindings.map((finding) => {
          const isClosed = finding.status === "Closed Verified";

          return (
            <Card key={finding.id} className="border-border shadow-xs overflow-hidden">
              <CardHeader className="bg-muted/20 border-b border-border p-4 md:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-xs font-mono font-bold bg-background">
                      {finding.refNo}
                    </Badge>
                    <CardTitle className="text-base font-bold text-foreground">
                      {finding.title}
                    </CardTitle>
                  </div>

                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={`text-xs font-bold ${
                        finding.severity === "Critical"
                          ? "border-destructive text-destructive bg-destructive/10"
                          : finding.severity === "High"
                          ? "border-destructive/60 text-destructive bg-destructive/5"
                          : "border-warning text-warning bg-warning/5"
                      }`}
                    >
                      {finding.severity === "Critical" ? "حرجة" : finding.severity === "High" ? "عالية" : "متوسطة"}
                    </Badge>

                    <Badge
                      variant={isClosed ? "secondary" : "outline"}
                      className={`text-xs font-semibold ${
                        isClosed ? "text-success border-success/30 bg-success/10 font-bold" : ""
                      }`}
                    >
                      {finding.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-4 md:p-5 space-y-4">
                
                {/* 5 C's Accordion / Summary Box */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  
                  {/* Criteria */}
                  <div className="p-3 rounded-xl border border-border bg-card space-y-1">
                    <span className="font-bold text-primary block">١. المعيار (Criteria):</span>
                    <p className="text-muted-foreground leading-relaxed">{finding.criteria}</p>
                  </div>

                  {/* Condition */}
                  <div className="p-3 rounded-xl border border-border bg-card space-y-1">
                    <span className="font-bold text-foreground block">٢. الواقع الفعلي (Condition):</span>
                    <p className="text-muted-foreground leading-relaxed">{finding.condition}</p>
                  </div>

                  {/* Cause */}
                  <div className="p-3 rounded-xl border border-border bg-card space-y-1">
                    <span className="font-bold text-foreground block">٣. السبب الجذري (Cause):</span>
                    <p className="text-muted-foreground leading-relaxed">{finding.cause}</p>
                  </div>

                  {/* Consequence */}
                  <div className="p-3 rounded-xl border border-destructive/20 bg-destructive/5 space-y-1">
                    <span className="font-bold text-destructive block">٤. الأثر والتعرض المالي (Consequence):</span>
                    <p className="text-foreground/90 leading-relaxed">{finding.consequence}</p>
                    {finding.financialExposureSR > 0 && (
                      <div className="pt-1 font-mono font-bold text-destructive">
                        المبلغ المقدر: {finding.financialExposureSR.toLocaleString()} ر.س
                      </div>
                    )}
                  </div>

                </div>

                {/* Corrective Action Box */}
                <div className="p-3.5 rounded-xl border border-primary/30 bg-primary/5 space-y-1 text-xs">
                  <span className="font-bold text-primary block">٥. التوصية والإجراء التصحيحي (Corrective Action):</span>
                  <p className="text-foreground/90 leading-relaxed font-medium whitespace-pre-line">
                    {finding.correctiveAction}
                  </p>
                </div>

                {/* Management Response & Commitment */}
                <div className="p-3.5 rounded-xl border border-border bg-muted/20 space-y-1 text-xs">
                  <span className="font-bold text-foreground block">رد والتزام الإدارة المعنية:</span>
                  <p className="text-muted-foreground leading-relaxed italic">
                    «{finding.managementResponse}»
                  </p>
                </div>

                {/* Verification & Action Bar */}
                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border text-xs">
                  <div className="flex flex-wrap items-center gap-4 text-muted-foreground">
                    <span>المسؤول: <strong className="text-foreground">{finding.actionOwner}</strong> ({finding.actionOwnerDepartment})</span>
                    <span>الموعد المستهدف: <strong className="text-foreground font-mono">{finding.targetDate}</strong></span>
                    <span>عمر الملاحظة: <strong className="font-mono">{finding.agingDays} يوم</strong></span>
                  </div>

                  <div className="flex items-center gap-2">
                    {isClosed ? (
                      <div className="flex items-center gap-1.5 text-xs font-bold text-success">
                        <CheckCircle2 className="w-4 h-4" />
                        <span>تم التحقق والإغلاق بواسطة المراجعة</span>
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        onClick={() => handleOpenVerifyModal(finding)}
                        className="gap-1.5 text-xs font-bold h-8 bg-success text-success-foreground hover:bg-success/90"
                      >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        التحقق الميداني والإغلاق (Verify & Close)
                      </Button>
                    )}
                  </div>
                </div>

                {/* Verification Audit Note if closed */}
                {isClosed && finding.verificationNotes && (
                  <div className="p-2.5 rounded-lg border border-success/20 bg-success/5 text-xs text-success font-medium">
                    ✓ {finding.verificationNotes}
                  </div>
                )}

              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* ========================================================================= */}
          </div>
        )}

      {/* ========================================================================= */}
      {/* 4. MODAL: VERIFY AND CLOSE FINDING */}
      {/* ========================================================================= */}
      <Dialog open={selectedFinding !== null} onOpenChange={(open) => !open && setSelectedFinding(null)}>
        <DialogContent className="max-w-md dir-rtl text-right">
          <DialogHeader className="border-b border-border pb-3 text-right">
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="text-xs font-bold text-success border-success/30 bg-success/5">
                اعتماد إغلاق الملاحظة
              </Badge>
              <ShieldCheck className="w-4 h-4 text-success" />
            </div>
            <DialogTitle className="text-base font-bold text-foreground mt-2">
              توثيق الفحص الميداني لإغلاق الملاحظة
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              لا يمكن إغلاق الملاحظة إلا بعد فحص أدلة الإدارة والتأكد من القضاء على السبب الجذري
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4 text-xs">
            <div className="p-3 rounded-xl border border-border bg-muted/20 space-y-1">
              <span className="font-bold text-foreground block">{selectedFinding?.title}</span>
              <p className="text-muted-foreground">{selectedFinding?.refNo}</p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground block">
                مذكرة التحقق المستقل للمراجع الداخلي (Audit Verification Memo):
              </label>
              <Textarea
                value={verificationNotes}
                onChange={(e) => setVerificationNotes(e.target.value)}
                rows={3}
                required
                className="text-xs bg-background"
              />
            </div>
          </div>

          <DialogFooter className="border-t border-border pt-3">
            <Button variant="outline" size="sm" onClick={() => setSelectedFinding(null)}>
              إلغاء
            </Button>
            <Button size="sm" onClick={handleConfirmVerification} className="bg-success text-success-foreground font-bold">
              تأكيد الإغلاق في سجل المتابعة
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
}
