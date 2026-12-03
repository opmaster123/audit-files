import React, { useState, useMemo, useEffect } from "react";
import {
  FileSpreadsheet,
  Download,
  Plus,
  Trash2,
  Copy,
  CheckCircle2,
  Filter,
  Layers,
  ArrowRight,
  Scale,
  FileText,
  ExternalLink
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { ENTERPRISE_DEPARTMENTS_DATA, DepartmentAuditProfile } from "@/data/internalAuditMasteryData";
import { DEPARTMENT_OPERATIONAL_CYCLES } from "@/data/departmentOperationalCycles";
import { STAGE_CASE_SIMULATION_PRESETS } from "@/data/caseStudySimData";

export interface RcmRow {
  id: string;
  deptId: string;
  objective: string;
  riskDescription: string;
  controlActivity: string;
  controlType: "مانع (Preventive)" | "كاشف (Detective)";
  nature: "آلي (Automated)" | "يدوي (Manual)" | "شبه آلي (IT-Dependent)";
  frequency: "لكل معاملة" | "يومي" | "أسبوعي" | "شهري" | "فصلي" | "لكل مهمة";
  auditTestProcedure: string;
  sampleSize: string;
  cosoPrinciple?: string;
}

export interface InteractiveRcmBuilderProps {
  initialDeptId?: string;
  initialCasePresetId?: string;
  onNavigateToSampleCalc?: (row: RcmRow) => void;
  onSendToFindingFormatter?: (row: RcmRow) => void;
}

export default function InteractiveRcmBuilder({
  initialDeptId = "procurement",
  initialCasePresetId,
  onNavigateToSampleCalc,
  onSendToFindingFormatter
}: InteractiveRcmBuilderProps) {
  const [selectedDeptId, setSelectedDeptId] = useState<string>(initialDeptId);
  const [selectedCasePresetId, setSelectedCasePresetId] = useState<string>(initialCasePresetId || "none");
  const [filterType, setFilterType] = useState<string>("all");

  // Keep in sync with parent department or case preset
  useEffect(() => {
    if (initialCasePresetId && STAGE_CASE_SIMULATION_PRESETS[initialCasePresetId]) {
      loadCasePreset(initialCasePresetId);
    } else if (initialDeptId && initialDeptId !== selectedDeptId) {
      setSelectedDeptId(initialDeptId);
      const dept = ENTERPRISE_DEPARTMENTS_DATA.find(d => d.id === initialDeptId) || ENTERPRISE_DEPARTMENTS_DATA[0];
      setRcmRows(generateDefaultRcmRows(dept));
    }
  }, [initialDeptId, initialCasePresetId]);

  const currentDept = useMemo(() => {
    return ENTERPRISE_DEPARTMENTS_DATA.find(d => d.id === selectedDeptId) || ENTERPRISE_DEPARTMENTS_DATA[0];
  }, [selectedDeptId]);

  const currentCycle = useMemo(() => {
    return DEPARTMENT_OPERATIONAL_CYCLES[currentDept.id] || DEPARTMENT_OPERATIONAL_CYCLES["procurement"];
  }, [currentDept.id]);

  // Initial RCM generated from the department's real vulnerabilities and operational steps
  const [rcmRows, setRcmRows] = useState<RcmRow[]>(() => {
    return generateDefaultRcmRows(currentDept);
  });

  // Load previous case study preset
  const loadCasePreset = (presetId: string) => {
    setSelectedCasePresetId(presetId);
    if (presetId === "none") {
      const dept = ENTERPRISE_DEPARTMENTS_DATA.find(d => d.id === selectedDeptId) || ENTERPRISE_DEPARTMENTS_DATA[0];
      setRcmRows(generateDefaultRcmRows(dept));
      toast.info("تمت العودة للنموذج التشغيلي القياسي للإدارة");
      return;
    }

    const preset = STAGE_CASE_SIMULATION_PRESETS[presetId];
    if (preset) {
      setSelectedDeptId(preset.departmentId);
      setRcmRows(preset.rcmRows);
      toast.success(`تم تحميل بيانات قضية المحاكاة: ${preset.caseTitle}`);
    }
  };

  // Re-generate or sync when department changes
  const handleDeptChange = (deptId: string) => {
    setSelectedDeptId(deptId);
    setSelectedCasePresetId("none");
    const dept = ENTERPRISE_DEPARTMENTS_DATA.find(d => d.id === deptId) || ENTERPRISE_DEPARTMENTS_DATA[0];
    setRcmRows(generateDefaultRcmRows(dept));
    toast.info(`تم توليد مصفوفة RCM لإدارة: ${dept.name}`);
  };

  function generateDefaultRcmRows(dept: DepartmentAuditProfile): RcmRow[] {
    const cycle = DEPARTMENT_OPERATIONAL_CYCLES[dept.id] || DEPARTMENT_OPERATIONAL_CYCLES["procurement"];
    const rows: RcmRow[] = [];

    // Add rows based on vulnerabilities
    dept.keyVulnerabilities.forEach((vuln, i) => {
      const step = cycle.steps[i % cycle.steps.length];
      rows.push({
        id: `RCM-${dept.id.toUpperCase().slice(0, 4)}-${String(i + 1).padStart(2, "0")}`,
        deptId: dept.id,
        objective: `ضمان صحة ونزاهة ${step?.title || vuln.title} وفق السياسات المعتمدة`,
        riskDescription: vuln.title + ": " + vuln.description,
        controlActivity: step?.keyControlPoint || "اعتماد صاحب الصلاحية والتحقق الآلي في نظام ERP",
        controlType: i % 2 === 0 ? "مانع (Preventive)" : "كاشف (Detective)",
        nature: i % 3 === 0 ? "آلي (Automated)" : i % 3 === 1 ? "شبه آلي (IT-Dependent)" : "يدوي (Manual)",
        frequency: i % 2 === 0 ? "لكل معاملة" : "شهري",
        auditTestProcedure: `فحص عينة من المستندات للتحقق من وجود ${step?.keyControlPoint || "الاعتمادات النظامية"} ومطابقة السجلات`,
        sampleSize: "25 - 45 معاملة"
      });
    });

    // Add row from top fraud scheme
    if (dept.topFraudSchemes[0]) {
      const fraud = dept.topFraudSchemes[0];
      rows.push({
        id: `RCM-${dept.id.toUpperCase().slice(0, 4)}-05`,
        deptId: dept.id,
        objective: `حماية أصول المنشأة من مخاطر ${fraud.title}`,
        riskDescription: fraud.mechanism,
        controlActivity: fraud.preventiveControls[0] || "تطبيق مبدأ فصل المهام واعتماد التواقيع الثنائية",
        controlType: "مانع (Preventive)",
        nature: "شبه آلي (IT-Dependent)",
        frequency: "لكل معاملة",
        auditTestProcedure: fraud.auditTestProcedures[0] || "فحص التطابق في الحسابات ومطابقة هوية المستفيد الحقيقي",
        sampleSize: "فحص شامل 100% للمعاملات عالية القيمة"
      });
    }

    return rows;
  }

  // Filtered rows
  const filteredRows = useMemo(() => {
    if (filterType === "preventive") return rcmRows.filter(r => r.controlType.includes("مانع"));
    if (filterType === "detective") return rcmRows.filter(r => r.controlType.includes("كاشف"));
    return rcmRows;
  }, [rcmRows, filterType]);

  // Add new blank row
  const handleAddRow = () => {
    const newRow: RcmRow = {
      id: `RCM-${currentDept.id.toUpperCase().slice(0, 4)}-${String(rcmRows.length + 1).padStart(2, "0")}`,
      deptId: currentDept.id,
      objective: "تحقيق الانضباط الرقابي للعملية المستهدفة",
      riskDescription: "خطر تشغيلي أو مالي قد يؤدي إلى انحراف عن الأهداف",
      controlActivity: "ضابط رقابي يتطلب توثيق الاعتماد والتحقق المستقل",
      controlType: "مانع (Preventive)",
      nature: "آلي (Automated)",
      frequency: "لكل معاملة",
      auditTestProcedure: "فحص عينة لاختبار فاعلية تصميم وتشغيل الضابط",
      sampleSize: "25 معاملة"
    };
    setRcmRows(prev => [...prev, newRow]);
    toast.success("تمت إضافة سطر رقابي جديد إلى مصفوفة RCM");
  };

  // Delete row
  const handleDeleteRow = (id: string) => {
    setRcmRows(prev => prev.filter(r => r.id !== id));
    toast.info("تم حذف السطر الرقابي");
  };

  // Export RCM to CSV
  const handleExportCsv = () => {
    const headers = [
      "رمز الرقابة",
      "الإدارة",
      "الهدف الرقابي",
      "وصف الخطر",
      "الضابط الرقابي المعتمد",
      "نوع الضابط",
      "طبيعة الرقابة",
      "تكرار الرقابة",
      "إجراء الفحص الميداني (TOC)",
      "حجم العينة"
    ];

    const csvContent = [
      headers.join(","),
      ...rcmRows.map(r => [
        `"${r.id}"`,
        `"${currentDept.name}"`,
        `"${r.objective.replace(/"/g, '""')}"`,
        `"${r.riskDescription.replace(/"/g, '""')}"`,
        `"${r.controlActivity.replace(/"/g, '""')}"`,
        `"${r.controlType}"`,
        `"${r.nature}"`,
        `"${r.frequency}"`,
        `"${r.auditTestProcedure.replace(/"/g, '""')}"`,
        `"${r.sampleSize}"`
      ].join(","))
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `RCM_${currentDept.id}_Matrix.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    toast.success("تم تصدير مصفوفة RCM بنجاح بصيغة CSV المتوافقة مع Excel!");
  };

  // Copy Summary
  const handleCopySummary = () => {
    const text = `مصفوفة المخاطر والضوابط الرقابية (RCM) - ${currentDept.name}\n` +
      `الدورة التشغيلية: ${currentCycle.cycleName}\n\n` +
      rcmRows.map((r, i) => `${i + 1}. [${r.id}] ${r.riskDescription}\n   - الضابط: ${r.controlActivity}\n   - النوع: ${r.controlType} (${r.nature})\n   - فحص المراجعة: ${r.auditTestProcedure}`).join("\n\n");
    navigator.clipboard.writeText(text);
    toast.success("تم نسخ ملخص مصفوفة RCM إلى الحافظة!");
  };

  // Export RCM to Enterprise Workpapers (/workpapers)
  const handleExportToWorkpapers = () => {
    const payload = {
      deptId: currentDept.id,
      deptName: currentDept.name,
      cycleName: currentCycle.cycleName,
      exportedAt: new Date().toISOString(),
      rowsCount: rcmRows.length,
      rows: rcmRows
    };
    try {
      localStorage.setItem("ia_workpapers_imported_rcm", JSON.stringify(payload));
      toast.success(`تم تجهيز مصفوفة RCM (${rcmRows.length} ضوابط) لأوراق العمل الميدانية بنجاح!`, {
        description: "تم حفظ المصفوفة في ذاكرة النظام، ويمكنك الآن فتح أوراق العمل لدمجها تلقائياً.",
        action: {
          label: "الانتقال لأوراق العمل",
          onClick: () => {
            window.location.href = "/workpapers?tab=5c_workpapers";
          }
        }
      });
    } catch {
      toast.error("حدث خطأ أثناء حفظ المصفوفة");
    }
  };

  return (
    <Card className="border-border bg-card shadow-xs">
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary text-xs font-bold gap-1">
                <FileSpreadsheet className="w-3.5 h-3.5" />
                RCM Matrix Generator
              </Badge>
              <CardTitle className="text-base font-black text-foreground">
                مولد ومحرر مصفوفة المخاطر والضوابط الرقابية (Interactive RCM Builder)
              </CardTitle>
            </div>
            <CardDescription className="text-xs text-muted-foreground">
              أداة ميدانية حية لإنشاء وتخصيص مصفوفة RCM لكبرى إدارات الشركات مع ربط الأهداف بالمخاطر والضوابط واختبارات الفحص وحجم العينة
            </CardDescription>
          </div>

          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <Button
              size="sm"
              variant="outline"
              onClick={handleExportToWorkpapers}
              className="text-xs font-bold gap-1.5 rounded-xl border-primary/30 text-primary hover:bg-primary/10 cursor-pointer"
              title="تصدير هذه المصفوفة مباشرة لنظام أوراق العمل الميدانية"
            >
              <ExternalLink className="w-3.5 h-3.5 text-primary" />
              <span>تصدير لأوراق العمل (/workpapers)</span>
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleCopySummary}
              className="text-xs font-bold gap-1.5 rounded-xl border-border"
            >
              <Copy className="w-3.5 h-3.5 text-primary" />
              <span>نسخ المصفوفة</span>
            </Button>
            <Button
              size="sm"
              onClick={handleExportCsv}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 rounded-xl shadow-xs"
            >
              <Download className="w-3.5 h-3.5" />
              <span>تصدير Excel (CSV)</span>
            </Button>
          </div>
        </div>

        {/* Department Switcher & Filter Pills */}
        <div className="pt-3 flex flex-col md:flex-row md:items-center justify-between gap-3 border-t border-border/60">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-muted-foreground flex items-center gap-1">
              <Layers className="w-3.5 h-3.5 text-primary" />
              الإدارة:
            </span>
            <select
              value={selectedDeptId}
              onChange={(e) => handleDeptChange(e.target.value)}
              className="text-xs font-bold bg-secondary/80 border border-border rounded-xl px-3 py-1.5 text-foreground focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer"
            >
              {ENTERPRISE_DEPARTMENTS_DATA.map(d => (
                <option key={d.id} value={d.id}>
                  {d.name} ({d.category})
                </option>
              ))}
            </select>

            {/* Case Study Presets Loader */}
            <span className="text-muted-foreground/40 hidden sm:inline">|</span>
            <span className="text-xs font-bold text-primary flex items-center gap-1">
              قضية من المراحل:
            </span>
            <select
              value={selectedCasePresetId}
              onChange={(e) => loadCasePreset(e.target.value)}
              className="text-xs font-bold bg-primary/10 border border-primary/30 rounded-xl px-2.5 py-1.5 text-primary focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer max-w-[280px] truncate"
              title="تحميل معطيات حالة عملية واقعية من المراحل السابقة"
            >
              <option value="none">-- اختر حالة سابقة لتطبيق RCM عليها --</option>
              {Object.values(STAGE_CASE_SIMULATION_PRESETS).map(preset => (
                <option key={preset.id} value={preset.id}>
                  {preset.stageBadge}: {preset.caseTitle.slice(0, 42)}...
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <span className="text-xs font-bold text-muted-foreground flex items-center gap-1 ml-1">
              <Filter className="w-3 h-3" />
              فلترة:
            </span>
            <button
              onClick={() => setFilterType("all")}
              className={cn(
                "px-2 py-0.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                filterType === "all" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              )}
            >
              الكل ({rcmRows.length})
            </button>
            <button
              onClick={() => setFilterType("preventive")}
              className={cn(
                "px-2 py-0.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                filterType === "preventive" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              )}
            >
              مانع
            </button>
            <button
              onClick={() => setFilterType("detective")}
              className={cn(
                "px-2 py-0.5 rounded-lg text-xs font-bold transition-all cursor-pointer",
                filterType === "detective" ? "bg-primary text-primary-foreground" : "bg-secondary text-muted-foreground hover:text-foreground"
              )}
            >
              كاشف
            </button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4 space-y-4">
        {/* Active Case Preset Banner */}
        {selectedCasePresetId !== "none" && STAGE_CASE_SIMULATION_PRESETS[selectedCasePresetId] && (
          <div className="p-3.5 rounded-xl border border-primary/40 bg-primary/10 flex flex-col md:flex-row md:items-center justify-between gap-3 animate-in fade-in duration-150">
            <div className="space-y-1">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-primary text-primary-foreground font-black text-[10px]">
                  {STAGE_CASE_SIMULATION_PRESETS[selectedCasePresetId].stageBadge}
                </Badge>
                <span className="text-xs font-black text-foreground">
                  {STAGE_CASE_SIMULATION_PRESETS[selectedCasePresetId].caseTitle}
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground leading-relaxed">
                {STAGE_CASE_SIMULATION_PRESETS[selectedCasePresetId].scenarioSummary}
              </p>
              <div className="flex items-center gap-4 pt-1 text-[10px] font-bold flex-wrap">
                <span className="text-destructive flex items-center gap-1">
                  💰 الأثر المالي: {STAGE_CASE_SIMULATION_PRESETS[selectedCasePresetId].financialImpact}
                </span>
                <span className="text-primary flex items-center gap-1">
                  ⚖️ مبدأ كوزو المنتهك: {STAGE_CASE_SIMULATION_PRESETS[selectedCasePresetId].cosoPrincipleViolated}
                </span>
              </div>
            </div>
            <Button
              size="sm"
              variant="outline"
              onClick={() => loadCasePreset("none")}
              className="text-xs font-bold rounded-lg shrink-0 border-primary/40 hover:bg-primary/20 cursor-pointer"
            >
              إلغاء والعودة للنموذج القياسي
            </Button>
          </div>
        )}
        {/* RCM Interactive Table */}
        <div className="overflow-x-auto rounded-xl border border-border">
          <table className="w-full text-right text-xs">
            <thead className="bg-secondary/70 text-foreground font-black border-b border-border">
              <tr>
                <th className="p-2.5 w-24">رمز الرقابة</th>
                <th className="p-2.5 min-w-[160px]">الخطر الرقابي المحتمل</th>
                <th className="p-2.5 min-w-[180px]">الضابط الرقابي المعتمد</th>
                <th className="p-2.5 w-24">النوع</th>
                <th className="p-2.5 w-28">طبيعة الرقابة</th>
                <th className="p-2.5 min-w-[200px]">إجراء فحص الرقابة (TOC)</th>
                <th className="p-2.5 w-28">حجم العينة</th>
                <th className="p-2.5 w-12 text-center">إجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {filteredRows.map((row) => (
                <tr key={row.id} className="hover:bg-secondary/20 transition-colors">
                  <td className="p-2.5 font-mono font-bold text-primary whitespace-nowrap">
                    {row.id}
                  </td>
                  <td className="p-2.5 text-foreground leading-relaxed">
                    <p className="line-clamp-2">{row.riskDescription}</p>
                    <span className="text-[10px] text-muted-foreground block mt-0.5 truncate">
                      الهدف: {row.objective}
                    </span>
                  </td>
                  <td className="p-2.5 text-foreground leading-relaxed">
                    <p className="line-clamp-2">{row.controlActivity}</p>
                    <span className="text-[10px] text-muted-foreground font-mono">
                      التكرار: {row.frequency}
                    </span>
                  </td>
                  <td className="p-2.5 whitespace-nowrap">
                    <Badge
                      variant="outline"
                      className={cn(
                        "text-[10px] font-bold",
                        row.controlType.includes("مانع")
                          ? "border-success/30 bg-success/10 text-success"
                          : "border-info/30 bg-info/10 text-info"
                      )}
                    >
                      {row.controlType.includes("مانع") ? "مانع" : "كاشف"}
                    </Badge>
                  </td>
                  <td className="p-2.5 text-muted-foreground whitespace-nowrap text-[11px]">
                    {row.nature}
                  </td>
                  <td className="p-2.5 text-muted-foreground leading-relaxed text-[11px]">
                    {row.auditTestProcedure}
                  </td>
                  <td className="p-2.5 whitespace-nowrap">
                    {onNavigateToSampleCalc ? (
                      <button
                        type="button"
                        onClick={() => onNavigateToSampleCalc(row)}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-primary/10 hover:bg-primary hover:text-primary-foreground text-primary border border-primary/20 transition-all font-mono text-[11px] font-bold cursor-pointer"
                        title="حساب عينة التدقيق الميداني وفق معايير IIA/AICPA"
                      >
                        <Scale className="w-3 h-3" />
                        <span>{row.sampleSize}</span>
                      </button>
                    ) : (
                      <span className="font-mono text-[11px] text-foreground font-bold">{row.sampleSize}</span>
                    )}
                  </td>
                  <td className="p-2.5 text-center">
                    <div className="flex items-center justify-center gap-1">
                      {onSendToFindingFormatter && (
                        <button
                          type="button"
                          onClick={() => onSendToFindingFormatter(row)}
                          className="text-muted-foreground hover:text-primary p-1 rounded-md transition-colors cursor-pointer"
                          title="صياغة ملاحظة رقابية لهذا الخطر (5 C's)"
                        >
                          <FileText className="w-3.5 h-3.5" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => handleDeleteRow(row.id)}
                        className="text-muted-foreground hover:text-destructive p-1 rounded-md transition-colors cursor-pointer"
                        title="حذف هذا السطر"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Bottom Actions */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 border-t border-border/60">
          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant="outline"
              onClick={handleAddRow}
              className="text-xs font-bold gap-1.5 rounded-xl border-dashed border-primary/50 text-primary hover:bg-primary/5 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>إضافة سطر رقابي مخصص للمصفوفة</span>
            </Button>
            <Button
              size="sm"
              variant="secondary"
              onClick={() => {
                const text = rcmRows.map(r => `[${r.id}] ${r.riskDescription} -> الضابط: ${r.controlActivity} (${r.controlType}) | العينة: ${r.sampleSize}`).join("\n");
                navigator.clipboard.writeText(text);
                toast.success("تم نسخ ملخص المصفوفة لأوراق العمل");
              }}
              className="text-xs font-bold gap-1.5 rounded-xl cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>نسخ المصفوفة</span>
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleExportToWorkpapers}
              className="text-xs font-bold gap-1.5 rounded-xl border-primary/40 text-primary hover:bg-primary/10 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>ترحيل لأوراق العمل</span>
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-[11px] text-muted-foreground font-medium">
              إجمالي الضوابط: {rcmRows.length} ضابط رقابي معتمد لإدارة {currentDept.name}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
