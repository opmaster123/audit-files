import React from "react";
import {
  FileText,
  Printer,
  Download,
  CheckCircle2,
  AlertTriangle,
  ShieldAlert,
  Building2,
  Workflow,
  Globe,
  Scale
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { DepartmentAuditProfile } from "@/data/internalAuditMasteryData";
import { DepartmentOperationalCycle } from "@/data/departmentOperationalCycles";

interface DepartmentDossierModalProps {
  dept: DepartmentAuditProfile;
  cycle: DepartmentOperationalCycle;
  triggerButton?: React.ReactNode;
}

export default function DepartmentDossierModal({ dept, cycle, triggerButton }: DepartmentDossierModalProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleDownloadDossier = () => {
    const content = `================================================================================
دوسييه الفحص الميداني الشامل المعتمد للمراجعة الداخلية
================================================================================
الإدارة: ${dept.name} (${dept.englishName})
التصنيف المؤسسي: ${dept.category}
الدورة التشغيلية: ${cycle.cycleName} [${cycle.cycleCode}]
تاريخ الإصدار: ${new Date().toLocaleDateString('ar-SA')}
المرجع الرقابي: معايير IIA 2024 العالمية • أطر الرقابة وكوسو (COSO IC & ERM) • معايير الأيزو (ISO)
================================================================================

1. نبذة عن كيف تعمل الإدارة في كبرى الشركات:
${cycle.overview}

المعايير الدولية الحاكمة:
${cycle.internationalStandards.map(s => `  • [${s.code}] ${s.name} - الجهة: ${s.issuer}\n    النطاق: ${s.scope}`).join("\n\n")}

2. مراحل الدورة التشغيلية المعيارية خطوة بخطوة (${cycle.steps.length} مراحل):
${cycle.steps.map(s => `المرحلة ${s.stepNumber}: ${s.title} (${s.stageName})\n  - الهدف: ${s.objective}\n  - المسؤول: ${s.responsibleRole}\n  - نقطة الرقابة الحاسمة: ${s.keyControlPoint}\n  - أفضل ممارسة دولية: ${s.governingStandardPractice}\n  - الوثيقة المعتمدة: ${s.standardDocument}`).join("\n\n")}

3. مصفوفة الثغرات والمشاكل التشغيلية (${dept.keyVulnerabilities.length} ثغرات):
${dept.keyVulnerabilities.map((v, i) => `${i + 1}. ${v.title} [مستوى الخطورة: ${v.impactLevel}]\n   - الوصف: ${v.description}\n   - السبب الجذري: ${v.rootCause}`).join("\n\n")}

4. أشهر قضايا ومخططات الاحتيال المالي (${dept.topFraudSchemes.length} مخططات):
${dept.topFraudSchemes.map((f, i) => `${i + 1}. [${f.id}] ${f.title} (${f.schemeType})\n   - آلية الحدوث: ${f.mechanism}\n   - المؤشرات الحمراء: ${f.redFlags.join(" | ")}\n   - الضوابط المانعة: ${f.preventiveControls.join(" | ")}\n   - إجراءات الفحص الميداني: ${f.auditTestProcedures.join(" | ")}`).join("\n\n")}

5. ورقة العمل الميدانية النموذجية:
مرجع الفحص: ${dept.workpaperExample.refNumber}
عنوان الورقة: ${dept.workpaperExample.title}
الهدف: ${dept.workpaperExample.objective}
نطاق العينة: ${dept.workpaperExample.sampleScope}
منهجية الاختبار: ${dept.workpaperExample.testingMethodology}
ملخص الملاحظات: ${dept.workpaperExample.findingsSummary}
النتيجة الرقابية: ${dept.workpaperExample.auditConclusion}

6. قائمة التحقق الرقابية (${dept.auditChecklist.length} بنود):
${dept.auditChecklist.map(c => `[${c.itemNumber}] ${c.controlRequirement}\n  - المعيار الحاكم: ${c.governingCriteria}\n  - طريقة التحقق: ${c.verificationMethod}`).join("\n\n")}

================================================================================
اعتماد رئيس مهمة التدقيق: ____________________   تاريخ الاعتماد: __ / __ / 2026
اعتماد رئيس المراجعة التنفيذي (CAE): _________
================================================================================`;

    const blob = new Blob(["\uFEFF" + content], { type: "text/plain;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `Audit_Fieldwork_Dossier_${dept.id}.txt`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("تم تنزيل الدوسييه الميداني المعتمد بنجاح!");
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        {triggerButton || (
          <Button
            size="sm"
            variant="outline"
            className="text-xs font-bold gap-1.5 rounded-xl border-border cursor-pointer shadow-xs"
          >
            <FileText className="w-3.5 h-3.5 text-primary" />
            <span>تصدير دوسييه الفحص الشامل (Dossier)</span>
          </Button>
        )}
      </DialogTrigger>

      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto p-6 font-sans text-right" dir="rtl">
        <DialogHeader className="border-b border-border pb-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary text-xs font-bold gap-1">
                  <Building2 className="w-3.5 h-3.5" />
                  Enterprise Audit Dossier
                </Badge>
                <DialogTitle className="text-lg font-black text-foreground">
                  دوسييه الفحص الميداني الشامل لإدارة {dept.name}
                </DialogTitle>
              </div>
              <p className="text-xs text-muted-foreground">
                حزمة التدقيق الميداني المعتمدة وفق معايير IIA 2024 العالمية وأطر الحوكمة والمخاطر
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <Button
                size="sm"
                onClick={handlePrint}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 rounded-xl cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>طباعة الدليل (Print / PDF)</span>
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={handleDownloadDossier}
                className="text-xs font-bold gap-1.5 rounded-xl border-border cursor-pointer"
              >
                <Download className="w-3.5 h-3.5 text-primary" />
                <span>تنزيل الملف (TXT)</span>
              </Button>
            </div>
          </div>
        </DialogHeader>

        {/* Dossier Content Body */}
        <div className="space-y-6 pt-2 text-xs leading-relaxed">
          {/* Executive Header Banner */}
          <div className="p-4 rounded-xl bg-secondary/40 border border-border space-y-2">
            <div className="flex items-center justify-between border-b border-border/50 pb-2">
              <span className="font-bold text-foreground">
                كود الإدارة: <strong className="font-mono text-primary">{dept.id.toUpperCase()}</strong> • المحور: <strong className="text-info">{dept.category}</strong>
              </span>
              <span className="font-mono text-[11px] text-muted-foreground">
                كود الدورة: {cycle.cycleCode}
              </span>
            </div>
            <p className="text-muted-foreground">
              {cycle.overview}
            </p>
          </div>

          {/* Section 1: Standards */}
          <div className="space-y-2">
            <h4 className="text-xs font-black text-foreground flex items-center gap-1.5 border-b border-border pb-1">
              <Globe className="w-3.5 h-3.5 text-primary" />
              1. المعايير الدولية والأطر المهنية الحاكمة:
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {cycle.internationalStandards.map((std, i) => (
                <div key={i} className="p-2.5 rounded-lg bg-card border border-border text-[11px] space-y-0.5">
                  <div className="flex justify-between font-bold">
                    <span className="text-primary font-mono">{std.code}</span>
                    <span className="text-muted-foreground">{std.issuer}</span>
                  </div>
                  <span className="text-foreground block font-bold">{std.name}</span>
                  <p className="text-muted-foreground">{std.scope}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Key Operational Cycle Steps */}
          <div className="space-y-2">
            <h4 className="text-xs font-black text-foreground flex items-center gap-1.5 border-b border-border pb-1">
              <Workflow className="w-3.5 h-3.5 text-primary" />
              2. مراحل الدورة التشغيلية المعيارية ({cycle.steps.length} مراحل):
            </h4>
            <div className="space-y-1.5">
              {cycle.steps.map(step => (
                <div key={step.stepNumber} className="p-2.5 rounded-lg bg-secondary/20 border border-border/60 flex items-start gap-2">
                  <span className="w-5 h-5 rounded-md bg-primary text-primary-foreground font-bold flex items-center justify-center shrink-0 text-[10px]">
                    {step.stepNumber}
                  </span>
                  <div className="flex-1 space-y-0.5">
                    <div className="flex justify-between">
                      <strong className="text-foreground">{step.title}</strong>
                      <span className="text-muted-foreground font-medium">{step.responsibleRole}</span>
                    </div>
                    <p className="text-muted-foreground text-[11px]">{step.objective}</p>
                    <div className="text-[10px] text-warning-foreground bg-warning/10 px-2 py-0.5 rounded mt-1 inline-block">
                      <strong>نقطة الرقابة:</strong> {step.keyControlPoint}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Vulnerabilities & Fraud */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="text-xs font-black text-foreground flex items-center gap-1.5 border-b border-border pb-1">
                <AlertTriangle className="w-3.5 h-3.5 text-warning" />
                3. أبرز الثغرات والمشاكل التشغيلية:
              </h4>
              <div className="space-y-1.5">
                {dept.keyVulnerabilities.map((v, i) => (
                  <div key={i} className="p-2 rounded-lg bg-card border border-border text-[11px]">
                    <div className="flex justify-between font-bold text-foreground">
                      <span>{v.title}</span>
                      <Badge variant="outline" className="text-[9px] border-destructive/30 text-destructive">{v.impactLevel}</Badge>
                    </div>
                    <p className="text-muted-foreground mt-0.5">{v.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-black text-foreground flex items-center gap-1.5 border-b border-border pb-1">
                <ShieldAlert className="w-3.5 h-3.5 text-destructive" />
                4. أشهر مخططات الاحتيال وضوابط المكافحة:
              </h4>
              <div className="space-y-1.5">
                {dept.topFraudSchemes.map((f, i) => (
                  <div key={i} className="p-2 rounded-lg bg-card border border-border text-[11px]">
                    <span className="font-bold text-destructive block">{f.title} ({f.schemeType})</span>
                    <p className="text-muted-foreground mt-0.5">{f.mechanism}</p>
                    <span className="text-primary font-medium block mt-1">
                      إجراء الفحص: {f.auditTestProcedures[0]}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Formal Sign-off Section */}
          <div className="pt-4 border-t border-border flex justify-between text-muted-foreground text-[11px] font-mono">
            <span>إعداد وتوثيق: فريق المراجعة الداخلية</span>
            <span>اعتماد رئيس المهمة (Lead Auditor): ____________________</span>
            <span>اعتماد الـ CAE: ____________________</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
