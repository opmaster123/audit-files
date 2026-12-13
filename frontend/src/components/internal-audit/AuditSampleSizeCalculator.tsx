import React, { useState, useMemo } from "react";
import {
  Calculator,
  Copy,
  Info,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  ExternalLink
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { STAGE_CASE_SIMULATION_PRESETS } from "@/data/caseStudySimData";

export interface AuditSampleSizeCalculatorProps {
  initialPopulation?: number;
  initialFrequency?: "periodic" | "continuous";
  initialCaseId?: string;
  onApplySampleToRcm?: (sampleSize: number, note: string) => void;
}

export default function AuditSampleSizeCalculator({
  initialPopulation = 2500,
  initialFrequency = "continuous",
  initialCaseId,
  onApplySampleToRcm
}: AuditSampleSizeCalculatorProps = {}) {
  const [populationSize, setPopulationSize] = useState<number>(initialPopulation);
  const [confidenceLevel, setConfidenceLevel] = useState<number>(95); // 90, 95, 99
  const [tolerableError, setTolerableError] = useState<number>(5); // % (usually 5% to 10%)
  const [expectedError, setExpectedError] = useState<number>(1); // % (usually 0% to 2%)
  const [frequency, setFrequency] = useState<"periodic" | "continuous">(initialFrequency);
  const [selectedCaseId, setSelectedCaseId] = useState<string>(initialCaseId || "none");

  // Load preset from previous case study
  const handleLoadCasePreset = (caseId: string) => {
    setSelectedCaseId(caseId);
    if (caseId === "none") {
      setPopulationSize(2500);
      setConfidenceLevel(95);
      setTolerableError(5);
      setExpectedError(1);
      setFrequency("continuous");
      toast.info("تمت استعادة معايير المعاينة الافتراضية");
      return;
    }

    const preset = STAGE_CASE_SIMULATION_PRESETS[caseId];
    if (preset && preset.samplingData) {
      setPopulationSize(preset.samplingData.populationSize);
      setConfidenceLevel(preset.samplingData.confidenceLevel);
      setTolerableError(preset.samplingData.tolerableError);
      setExpectedError(preset.samplingData.expectedError);
      setFrequency(preset.samplingData.frequency);
      toast.success(`تم استيراد مجتمع عمليات ${preset.stageBadge}: ${preset.caseTitle}`);
    }
  };

  // Calculate Statistical Sample Size
  const sampleResult = useMemo(() => {
    if (frequency === "periodic") {
      // Frequency-based sampling for routine periodic controls (AICPA / IIA guidelines)
      let size = 25;
      const method = "معاينة عشوائية بسيطة (Simple Random Sampling)";
      let note = "للضوابط اليومية أو المتكررة عدة مرات يومياً، ينصح بفحص ما بين 25 إلى 45 معاملة.";
      if (populationSize <= 4) {
        size = populationSize;
        note = "للضوابط الربع سنوية (4 مرات سنوياً)، يجب فحص كافة العمليات بنسبة 100%.";
      } else if (populationSize <= 12) {
        size = Math.min(populationSize, 5);
        note = "للضوابط الشهرية (12 مرة سنوياً)، ينصح بفحص ما بين 2 إلى 5 أشهر مختلفة.";
      } else if (populationSize <= 52) {
        size = 15;
        note = "للضوابط الأسبوعية (52 أسبوعاً)، ينصح باختيار عينة من 10 إلى 15 أسبوعاً.";
      } else if (populationSize <= 250) {
        size = 25;
        note = "للضوابط اليومية (250 يوم عمل)، ينصح باختيار 25 إلى 30 يوماً متفرقاً.";
      } else {
        size = 45;
        note = "للضوابط المتكررة عدة مرات يومياً، العينة القياسية هي 45 معاملة.";
      }
      return { size, method, note, allowableDeviations: 0 };
    }

    // Statistical Attribute Sampling formula:
    // Z-scores: 90% -> 1.645, 95% -> 1.96, 99% -> 2.576
    const z = confidenceLevel === 99 ? 2.576 : confidenceLevel === 90 ? 1.645 : 1.96;
    const p = Math.max(0.01, expectedError / 100);
    const e = Math.max(0.01, tolerableError / 100);

    // n0 = (Z^2 * p * (1-p)) / e^2
    const n0 = (Math.pow(z, 2) * p * (1 - p)) / Math.pow(e, 2);
    // Finite population correction: n = n0 / (1 + (n0 - 1) / N)
    const n = Math.ceil(n0 / (1 + (n0 - 1) / populationSize));

    // Clamp between reasonable audit bounds
    const finalSize = Math.max(15, Math.min(populationSize, Math.round(n)));

    return {
      size: finalSize,
      method: populationSize > 1000 ? "معاينة عشوائية منتظمة (Systematic Random Sampling)" : "معاينة طبقية عشوائية (Stratified Random Sampling)",
      note: `بناءً على مستوى ثقة ${confidenceLevel}% ونسبة خطأ مقبولة ${tolerableError}%، فإن حجم العينة ${finalSize} يوفر تأكيداً كافياً لتقدير موثوقية الرقابة.`,
      allowableDeviations: expectedError === 0 ? 0 : Math.floor(finalSize * (expectedError / 100))
    };
  }, [populationSize, confidenceLevel, tolerableError, expectedError, frequency]);

  const handleCopy = () => {
    const text = `توثيق حجم عينة الفحص الميداني وفق معايير IIA 2024:\n` +
      `- حجم مجتمع العمليات (N): ${populationSize.toLocaleString()} معاملة\n` +
      `- مستوى الثقة المعتمد: ${confidenceLevel}%\n` +
      `- نسبة الانحراف المقبولة: ${tolerableError}%\n` +
      `- نسبة الانحراف المتوقعة: ${expectedError}%\n` +
      `- حجم العينة المطلوب فحصه (n): ${sampleResult.size} معاملة\n` +
      `- أسلوب السحب الموصى به: ${sampleResult.method}\n` +
      `- الانحرافات المسموحة لقبول الرقابة: ${sampleResult.allowableDeviations} انحراف`;
    navigator.clipboard.writeText(text);
    toast.success("تم نسخ توثيق عينة الفحص لورقة العمل!");
  };

  const handleExportToWorkpapers = () => {
    const payload = {
      populationSize,
      confidenceLevel,
      tolerableError,
      expectedError,
      frequency,
      sampleSize: sampleResult.size,
      method: sampleResult.method,
      note: sampleResult.note,
      allowableDeviations: sampleResult.allowableDeviations,
      calculatedAt: new Date().toISOString()
    };
    try {
      localStorage.setItem("ia_workpapers_imported_sample", JSON.stringify(payload));
      toast.success(`تم حفظ وتجهيز توثيق العينة (${sampleResult.size} معاملة) لنظام أوراق العمل الميدانية!`, {
        description: "يمكنك الآن فتح شاشة أوراق العمل لدمج معايير العينة في فحص الضوابط.",
        action: {
          label: "الانتقال لأوراق العمل (/workpapers)",
          onClick: () => {
            window.location.href = "/workpapers?tab=ai_sampling";
          }
        }
      });
    } catch {
      toast.error("حدث خطأ أثناء حفظ توثيق العينة");
    }
  };

  return (
    <Card className="border-border bg-card shadow-xs">
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary text-xs font-bold gap-1">
                <Calculator className="w-3.5 h-3.5" />
                Audit Sampling Tool
              </Badge>
              <CardTitle className="text-base font-black text-foreground">
                حاسبة حجم العينات الإحصائية الميدانية (Audit Sample Size Calculator)
              </CardTitle>
            </div>
            <CardDescription className="text-xs text-muted-foreground">
              حساب حجم العينة الإحصائية لاختبار فاعلية الضوابط (Test of Controls) بموجب معايير IIA العالمية وإرشادات AICPA
            </CardDescription>
          </div>

          <div className="flex items-center gap-2 flex-wrap self-start sm:self-auto">
            <Button
              size="sm"
              variant="outline"
              onClick={handleExportToWorkpapers}
              className="text-xs font-bold gap-1.5 rounded-xl border-primary/30 text-primary hover:bg-primary/10 cursor-pointer"
            >
              <ExternalLink className="w-3.5 h-3.5 text-primary" />
              <span>تصدير لأوراق العمل (/workpapers)</span>
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={handleCopy}
              className="text-xs font-bold gap-1.5 rounded-xl border-border"
            >
              <Copy className="w-3.5 h-3.5 text-primary" />
              <span>نسخ التوثيق</span>
            </Button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-5 space-y-6">
        {/* Case Study Data Ingestion Selector */}
        <div className="p-3 rounded-xl border border-primary/30 bg-primary/5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-bold text-primary flex items-center gap-1.5">
              استيراد مجتمع عمليات من القضايا السابقة:
            </span>
            <select
              value={selectedCaseId}
              onChange={(e) => handleLoadCasePreset(e.target.value)}
              className="text-xs font-bold bg-primary/10 border border-primary/40 rounded-xl px-2.5 py-1 text-primary focus:outline-none focus:ring-1 focus:ring-primary cursor-pointer max-w-[320px] truncate"
              title="اختر حالة واقعية من المراحل السابقة لتحميل مجتمع عملياتها"
            >
              <option value="none">-- حساب عينة مخصصة يدوياً --</option>
              {Object.values(STAGE_CASE_SIMULATION_PRESETS).map(preset => (
                <option key={preset.id} value={preset.id}>
                  {preset.stageBadge}: مجتمع {preset.samplingData.populationSize.toLocaleString()} مفردة
                </option>
              ))}
            </select>
          </div>
          {selectedCaseId !== "none" && (
            <Button
              size="sm"
              variant="ghost"
              onClick={() => handleLoadCasePreset("none")}
              className="text-xs h-7 px-2 font-bold text-muted-foreground hover:text-foreground cursor-pointer"
            >
              إلغاء والعودة ليدوي
            </Button>
          )}
        </div>

        {/* Active Case Sampling Rationale Banner */}
        {selectedCaseId !== "none" && STAGE_CASE_SIMULATION_PRESETS[selectedCaseId] && (
          <div className="p-3.5 rounded-xl border border-primary/30 bg-primary/10 space-y-1.5 animate-in fade-in duration-150">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className="bg-primary text-primary-foreground font-black text-[10px]">
                {STAGE_CASE_SIMULATION_PRESETS[selectedCaseId].stageBadge}
              </Badge>
              <span className="text-xs font-black text-foreground">
                {STAGE_CASE_SIMULATION_PRESETS[selectedCaseId].caseTitle}
              </span>
            </div>
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              <strong>وصف المجتمع:</strong> {STAGE_CASE_SIMULATION_PRESETS[selectedCaseId].samplingData.populationDescription}
            </p>
            <p className="text-[11px] text-primary leading-relaxed font-bold">
              💡 <strong>الأساس الرقابي للمعاينة:</strong> {STAGE_CASE_SIMULATION_PRESETS[selectedCaseId].samplingData.auditRationale}
            </p>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Controls Input Form */}
          <div className="space-y-4">
            {/* Sampling Mode Switcher */}
            <div>
              <label className="text-xs font-bold text-foreground block mb-1.5">
                طبيعة العمليات محل الفحص:
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setFrequency("continuous")}
                  className={cn(
                    "p-2.5 rounded-xl border text-xs font-bold transition-all text-center cursor-pointer",
                    frequency === "continuous"
                      ? "bg-primary text-primary-foreground border-primary shadow-xs font-black"
                      : "bg-secondary/40 border-border text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  معاملات مستمرة ضخمة (فواتير، أوامر)
                </button>
                <button
                  type="button"
                  onClick={() => setFrequency("periodic")}
                  className={cn(
                    "p-2.5 rounded-xl border text-xs font-bold transition-all text-center cursor-pointer",
                    frequency === "periodic"
                      ? "bg-primary text-primary-foreground border-primary shadow-xs font-black"
                      : "bg-secondary/40 border-border text-muted-foreground hover:bg-secondary hover:text-foreground"
                  )}
                >
                  ضوابط دورية (أسبوعية، شهرية، فصيلة)
                </button>
              </div>
            </div>

            {/* Population Size */}
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-foreground">حجم مجتمع العمليات الخاضع للتدقيق (N):</span>
                <span className="font-mono text-primary font-black">{populationSize.toLocaleString()} معاملة</span>
              </div>
              <input
                type="range"
                min={10}
                max={20000}
                step={50}
                value={populationSize}
                onChange={(e) => setPopulationSize(Number(e.target.value))}
                className="w-full accent-primary cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-muted-foreground font-mono mt-0.5">
                <span>10</span>
                <span>5,000</span>
                <span>10,000</span>
                <span>20,000+</span>
              </div>
            </div>

            {/* Confidence Level */}
            <div>
              <label className="text-xs font-bold text-foreground block mb-1.5">
                مستوى الثقة الإحصائي المطلوب (Confidence Level):
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[90, 95, 99].map((lvl) => (
                  <button
                    key={lvl}
                    type="button"
                    onClick={() => setConfidenceLevel(lvl)}
                    className={cn(
                      "p-2 rounded-xl border text-xs font-bold transition-all cursor-pointer",
                      confidenceLevel === lvl
                        ? "bg-primary text-primary-foreground border-primary shadow-xs"
                        : "bg-secondary/40 border-border text-muted-foreground hover:bg-secondary"
                    )}
                  >
                    {lvl}% {lvl === 95 && "(قياسي)"}
                  </button>
                ))}
              </div>
            </div>

            {/* Tolerable & Expected Error */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-foreground block mb-1">
                  نسبة الخطأ المقبولة (Tolerable %):
                </label>
                <select
                  value={tolerableError}
                  onChange={(e) => setTolerableError(Number(e.target.value))}
                  className="w-full text-xs font-bold bg-secondary/70 border border-border rounded-xl p-2 text-foreground"
                >
                  <option value={3}>3% (مخاطر عالية جداً)</option>
                  <option value={5}>5% (المعيار الأكثر شيوعاً)</option>
                  <option value={7}>7% (مخاطر معتدلة)</option>
                  <option value={10}>10% (مخاطر منخفضة)</option>
                </select>
              </div>

              <div>
                <label className="text-xs font-bold text-foreground block mb-1">
                  نسبة الخطأ المتوقعة (Expected %):
                </label>
                <select
                  value={expectedError}
                  onChange={(e) => setExpectedError(Number(e.target.value))}
                  className="w-full text-xs font-bold bg-secondary/70 border border-border rounded-xl p-2 text-foreground"
                >
                  <option value={0}>0% (ضوابط قوية تاريخياً)</option>
                  <option value={1}>1% (انحرافات نادرة)</option>
                  <option value={2}>2% (تاريخ من الملاحظات)</option>
                </select>
              </div>
            </div>
          </div>

          {/* Result Output Card */}
          <div className="bg-secondary/30 border border-border p-5 rounded-2xl flex flex-col justify-between space-y-4">
            <div className="space-y-3">
              <span className="text-xs font-black text-foreground block border-b border-border pb-2 flex items-center gap-1.5">
                نتيجة احتساب العينة الإحصائية والتوجيه المهني:
              </span>

              {/* Big Number Badge */}
              <div className="p-4 rounded-xl bg-card border border-border text-center shadow-xs">
                <span className="text-[11px] text-muted-foreground block font-medium mb-0.5">
                  حجم العينة المطلوب فحصها (Sample Size):
                </span>
                <span className="text-3xl font-black text-primary font-mono block">
                  {sampleResult.size} <span className="text-sm font-bold text-foreground">معاملة / عينة</span>
                </span>
                <span className="text-[11px] text-muted-foreground font-mono mt-1 block">
                  تمثل نسبة {((sampleResult.size / populationSize) * 100).toFixed(1)}% من إجمالي المجتمع
                </span>
              </div>

              {/* Sampling Method & Criteria */}
              <div className="space-y-2 text-xs">
                <div className="p-2.5 rounded-xl bg-card border border-border flex items-center justify-between">
                  <span className="text-muted-foreground font-medium">أسلوب السحب الموصى به:</span>
                  <span className="font-bold text-foreground">{sampleResult.method}</span>
                </div>

                <div className="p-2.5 rounded-xl bg-card border border-border flex items-center justify-between">
                  <span className="text-muted-foreground font-medium">الحد الأقصى للانحرافات المقبولة:</span>
                  <Badge variant="outline" className={cn(
                    "font-bold",
                    sampleResult.allowableDeviations === 0 ? "border-success/30 text-success bg-success/5" : "border-warning/30 text-warning bg-warning/5"
                  )}>
                    {sampleResult.allowableDeviations === 0 ? "صفر انحرافات (Zero Tolerance)" : `${sampleResult.allowableDeviations} انحراف كحد أقصى`}
                  </Badge>
                </div>
              </div>

              <div className="text-[11px] text-muted-foreground leading-relaxed p-2.5 rounded-xl bg-primary/5 border border-primary/20">
                <span className="font-bold text-primary block mb-0.5">إرشاد معايير IIA 2024:</span>
                {sampleResult.note}
              </div>
            </div>

            {/* Alert on Deviations */}
            <div className="p-2.5 rounded-xl bg-destructive/5 border border-destructive/20 text-[11px] text-destructive leading-relaxed flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
              <span>
                <strong>توجيه رقابي:</strong> في حال اكتشاف انحراف واحد يتجاوز الحد المسموح، يُحظر استبدال العينة بعينة بديلة؛ بل يجب توسيع الفحص أو إثبات ضعف الضابط كملاحظة رقابية رسمية.
              </span>
            </div>

            {/* Action Bar for Interconnectivity */}
            <div className="pt-2 flex flex-wrap items-center justify-end gap-2 border-t border-border/60">
              <Button
                size="sm"
                variant="outline"
                onClick={handleExportToWorkpapers}
                className="text-xs font-bold gap-1.5 rounded-xl border-primary/40 text-primary hover:bg-primary/10 cursor-pointer"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                <span>ترحيل النتيجة لأوراق العمل</span>
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={() => {
                  const text = `توثيق عينة المراجعة (Audit Sampling Memo):\n- حجم المجتمع (N): ${populationSize.toLocaleString()} معاملة\n- منهجية المعاينة: ${sampleResult.method}\n- مستوى الثقة: ${confidenceLevel}% | الخطأ المقبول: ${tolerableError}%\n- حجم العينة المستخرج: ${sampleResult.size} معاملة (${((sampleResult.size / populationSize) * 100).toFixed(1)}% من المجتمع)\n- الحد المسموح للانحرافات: ${sampleResult.allowableDeviations} انحراف وفق معايير IIA/AICPA.`;
                  navigator.clipboard.writeText(text);
                  toast.success("تم نسخ مذكرة توثيق العينة الإحصائية لأوراق العمل بنجاح ✓");
                }}
                className="text-xs font-bold gap-1.5 rounded-xl cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5 text-primary" />
                <span>نسخ توثيق العينة لأوراق العمل</span>
              </Button>
              {onApplySampleToRcm && (
                <Button
                  size="sm"
                  onClick={() => onApplySampleToRcm(sampleResult.size, sampleResult.note)}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 rounded-xl cursor-pointer"
                >
                  <span>تطبيق في مصفوفة RCM</span>
                </Button>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
