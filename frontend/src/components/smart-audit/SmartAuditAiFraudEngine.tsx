import React, { useState } from "react";
import {
  Cpu,
  Flame,
  AlertTriangle,
  Search,
  CheckCircle2,
  XCircle,
  Play,
  BarChart3,
  ShieldAlert,
  ArrowRight,
  Filter
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { AiFraudAnomaly } from "./smart-audit-types";
import { BENFORD_ANALYSIS_DATA } from "./smart-audit-mock-data";

interface SmartAuditAiFraudEngineProps {
  anomalies: AiFraudAnomaly[];
  onUpdateAnomalyStatus: (id: string, status: AiFraudAnomaly["status"], notes?: string) => void;
}

export default function SmartAuditAiFraudEngine({
  anomalies,
  onUpdateAnomalyStatus,
}: SmartAuditAiFraudEngineProps) {
  const [filterCategory, setFilterCategory] = useState<string>("ALL");
  const [isScanning, setIsScanning] = useState(false);
  const [scanMessage, setScanMessage] = useState<string | null>(null);

  // Disposition Modal
  const [activeAnomaly, setActiveAnomaly] = useState<AiFraudAnomaly | null>(null);
  const [dispositionNotes, setDispositionNotes] = useState("");
  const [dispositionAction, setDispositionAction] = useState<AiFraudAnomaly["status"]>("Confirmed Anomaly");

  const filteredAnomalies = anomalies.filter((a) =>
    filterCategory === "ALL" ? true : a.category === filterCategory
  );

  const totalFlaggedAmount = anomalies
    .filter((a) => a.status !== "Dismissed")
    .reduce((sum, a) => sum + a.suspectAmountSR, 0);

  const handleRunScan = () => {
    setIsScanning(true);
    setScanMessage(null);
    setTimeout(() => {
      setIsScanning(false);
      setScanMessage("اكتمل فحص 24,580 عملية مالية وتشغيلية خلال آخر 30 يوماً؛ تم تأكيد سلامة 99.8% من العمليات ورصد 5 مؤشرات حمراء.");
    }, 1200);
  };

  const handleOpenDisposition = (anomaly: AiFraudAnomaly, action: AiFraudAnomaly["status"]) => {
    setActiveAnomaly(anomaly);
    setDispositionAction(action);
    setDispositionNotes(anomaly.auditorActionNotes || "");
  };

  const handleSaveDisposition = () => {
    if (!activeAnomaly) return;
    onUpdateAnomalyStatus(activeAnomaly.id, dispositionAction, dispositionNotes);
    setActiveAnomaly(null);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HEADER & LIVE ANOMALY ENGINE OVERVIEW */}
      {/* ========================================================================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl border border-border bg-card">
        <div className="space-y-1.5 max-w-2xl">
          <Badge variant="outline" className="text-xs font-bold text-destructive border-destructive/30 bg-destructive/5 flex items-center gap-1.5 w-fit">
            <Cpu className="w-3.5 h-3.5 text-destructive" />
            محرك الرقابة المستمرة والذكاء الاصطناعي (Continuous Auditing & AI Fraud Engine)
          </Badge>
          <h2 className="text-xl md:text-2xl font-black text-foreground">
            كشف مؤشرات الاحتيال والانحرافات الجوهرية (Red Flags Analyzer)
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            خوارزميات مراقبة لحظية تفحص قواعد بيانات الـ ERP، الرواتب، والمشتريات لاكتشاف أنماط التلاعب وتعارض المصالح وتجزئة الصلاحيات.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <Button
            size="sm"
            onClick={handleRunScan}
            disabled={isScanning}
            className="gap-2 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90"
          >
            {isScanning ? (
              <span className="flex items-center gap-2">
                <span className="w-3.5 h-3.5 border-2 border-primary-foreground border-t-transparent rounded-full animate-spin" />
                جاري الفحص المتقدم...
              </span>
            ) : (
              <>
                <Play className="w-4 h-4" />
                تشغيل المسح الآلي المستمر
              </>
            )}
          </Button>
        </div>
      </div>

      {scanMessage && (
        <div className="p-4 rounded-xl border border-primary/30 bg-primary/5 text-xs text-foreground font-semibold flex items-center gap-2 animate-in fade-in">
          <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
          <span>{scanMessage}</span>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        
        <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>إجمالي المبالغ تحت الاشتباه</span>
            <Flame className="w-4 h-4 text-destructive" />
          </div>
          <span className="text-2xl font-black text-foreground">
            {(totalFlaggedAmount / 1000).toFixed(0)}k <span className="text-xs font-medium text-muted-foreground">ر.س</span>
          </span>
          <p className="text-xs text-muted-foreground">
            تتضمن صفقات مجزأة ومطابقات حسابات بنكية متطابقة
          </p>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>القواعد الرقابية النشطة</span>
            <ShieldAlert className="w-4 h-4 text-primary" />
          </div>
          <span className="text-2xl font-black text-foreground">18 قاعدة آلية</span>
          <p className="text-xs text-muted-foreground">
            فحص آلي على مدار الساعة مع تنبيهات فورية لفريق المراجعة
          </p>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>دقة النموذج التحليلي</span>
          </div>
          <span className="text-2xl font-black text-foreground">94.8%</span>
          <p className="text-xs text-muted-foreground">
            معدل الإيجابيات الكاذبة (False Positives) أقل من 3.2%
          </p>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 2. BENFORD'S LAW VISUAL ANALYZER */}
      {/* ========================================================================= */}
      <Card className="border-border shadow-xs">
        <CardHeader className="bg-muted/20 border-b border-border p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-primary" />
                تحليل قانون بنفورد الرقمي لفواتير المدفوعات (Benford's Law Digital Analysis)
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground mt-0.5">
                فحص التوزيع التكراري للرقم الأول لكشف التلاعب المصطنع والمبالغ المجزأة
              </CardDescription>
            </div>
            <Badge variant="outline" className="text-xs font-bold text-destructive border-destructive/30 bg-destructive/5">
              ⚠️ رصد انحراف غير طبيعي عند الرقم (4)
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-5 space-y-4">
          <div className="grid grid-cols-9 gap-2 text-center text-xs">
            {BENFORD_ANALYSIS_DATA.map((item) => {
              const isSpike = item.status === "Anomaly Spike";
              return (
                <div
                  key={item.digit}
                  className={`p-3 rounded-xl border transition-all ${
                    isSpike
                      ? "border-destructive bg-destructive/10 ring-2 ring-destructive/30 shadow-xs"
                      : "border-border bg-muted/20"
                  }`}
                >
                  <span className="text-base font-black text-foreground block mb-1">
                    {item.digit}
                  </span>
                  
                  {/* Visual Bar Height comparison */}
                  <div className="h-20 flex items-end justify-center gap-1.5 my-2">
                    <div
                      className="w-2.5 bg-muted-foreground/40 rounded-t-sm"
                      style={{ height: `${item.benfordExpected * 2}px` }}
                      title={`المتوقع: ${item.benfordExpected}%`}
                    />
                    <div
                      className={`w-2.5 rounded-t-sm ${isSpike ? "bg-destructive font-bold" : "bg-primary"}`}
                      style={{ height: `${item.actualObserved * 2}px` }}
                      title={`الفعلي: ${item.actualObserved}%`}
                    />
                  </div>

                  <div className="text-2xs space-y-0.5 font-mono">
                    <span className="text-muted-foreground block">{item.benfordExpected}%</span>
                    <span className={`font-bold ${isSpike ? "text-destructive" : "text-primary"}`}>
                      {item.actualObserved}%
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="p-4 rounded-xl border border-destructive/20 bg-destructive/5 text-xs text-foreground/90 leading-relaxed flex items-start gap-2.5">
            <AlertTriangle className="w-4 h-4 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <strong className="text-destructive font-bold">تفسير الذكاء الاصطناعي للانحراف: </strong>
              تجاوزت التكرارات الفعلية للرقم (4) النسبة المتوقعة بـ +42%، ويرجع ذلك إلى تكرار إصدار أوامر شراء بقيم (49,500 إلى 49,800 ريال) للالتفاف على سقف صلاحية المناقصة البالغ 50,000 ريال.
            </div>
          </div>
        </CardContent>
      </Card>

      {/* ========================================================================= */}
      {/* 3. LIVE RED FLAGS STREAM */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h3 className="text-base font-bold text-foreground flex items-center gap-2">
            <Flame className="w-4 h-4 text-destructive" />
            سجل العمليات المشبوهة المرصودة ({filteredAnomalies.length})
          </h3>

          <div className="flex items-center gap-2">
            <Button
              size="sm"
              variant={filterCategory === "ALL" ? "default" : "outline"}
              onClick={() => setFilterCategory("ALL")}
              className="text-xs h-8"
            >
              الكل
            </Button>
            <Button
              size="sm"
              variant={filterCategory === "Split PO" ? "default" : "outline"}
              onClick={() => setFilterCategory("Split PO")}
              className="text-xs h-8"
            >
              تجزئة العقود
            </Button>
            <Button
              size="sm"
              variant={filterCategory === "Duplicate IBAN" ? "default" : "outline"}
              onClick={() => setFilterCategory("Duplicate IBAN")}
              className="text-xs h-8"
            >
              تطابق الآيبان
            </Button>
            <Button
              size="sm"
              variant={filterCategory === "Ghost Employee" ? "default" : "outline"}
              onClick={() => setFilterCategory("Ghost Employee")}
              className="text-xs h-8"
            >
              موظفون وهميون
            </Button>
          </div>
        </div>

        <div className="space-y-3">
          {filteredAnomalies.map((item) => (
            <Card key={item.id} className="border-border shadow-xs overflow-hidden">
              <div className="p-4 md:p-5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                
                {/* Information */}
                <div className="space-y-1.5 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline" className="text-2xs font-mono bg-background">
                      {item.ruleCode}
                    </Badge>
                    <Badge
                      variant="outline"
                      className={`text-xs font-bold ${
                        item.severity === "High"
                          ? "border-destructive text-destructive bg-destructive/10"
                          : "border-warning text-warning bg-warning/10"
                      }`}
                    >
                      مستوى الخطورة: {item.severity === "High" ? "مرتفع" : "متوسط"}
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      دقة الرصد: {item.confidenceScore}%
                    </Badge>
                    <span className="text-xs text-muted-foreground font-mono">
                      📅 {item.flagDate}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-foreground">
                    {item.ruleName}
                  </h4>

                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </p>

                  <div className="flex items-center gap-3 text-xs text-muted-foreground pt-1">
                    <span>رقم الحركة: <strong className="font-mono text-foreground">{item.transactionRef}</strong></span>
                    <span>المبلغ المعني: <strong className="font-mono text-destructive font-bold">{item.suspectAmountSR.toLocaleString()} ر.س</strong></span>
                    {item.auditorActionNotes && (
                      <span className="text-primary font-medium">• ملحوظة المراجع: {item.auditorActionNotes}</span>
                    )}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 self-end md:self-center">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleOpenDisposition(item, "Under Investigation")}
                    className="text-xs h-8 font-semibold"
                  >
                    فتح تحقيق
                  </Button>

                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => handleOpenDisposition(item, "Confirmed Anomaly")}
                    className="text-xs h-8 font-bold"
                  >
                    تأكيد الانحراف
                  </Button>

                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => handleOpenDisposition(item, "Dismissed")}
                    className="text-xs h-8 text-muted-foreground"
                  >
                    استبعاد كمبرر
                  </Button>
                </div>

              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 4. DISPOSITION MODAL */}
      {/* ========================================================================= */}
      <Dialog open={activeAnomaly !== null} onOpenChange={(open) => !open && setActiveAnomaly(null)}>
        <DialogContent className="max-w-md dir-rtl text-right">
          <DialogHeader className="border-b border-border pb-3 text-right">
            <DialogTitle className="text-base font-bold text-foreground">
              تحديد الإجراء المهني للمؤشر الرقابي
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              تسجيل نتيجة فحص المراجع الداخلي وتوثيق السبب في سجل المسار التدقيقي
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4 text-xs">
            <div className="p-3 rounded-xl border border-border bg-muted/20 space-y-1">
              <span className="font-bold text-foreground block">{activeAnomaly?.ruleName}</span>
              <p className="text-muted-foreground">{activeAnomaly?.description}</p>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground block">
                ملاحظات وتبرير القرار المهني:
              </label>
              <Textarea
                value={dispositionNotes}
                onChange={(e) => setDispositionNotes(e.target.value)}
                placeholder="وضح المستندات المفحوصة وسبب الاعتماد أو الإحالة..."
                rows={3}
                className="text-xs bg-background"
              />
            </div>
          </div>

          <DialogFooter className="border-t border-border pt-3">
            <Button variant="outline" size="sm" onClick={() => setActiveAnomaly(null)}>
              إلغاء
            </Button>
            <Button size="sm" onClick={handleSaveDisposition} className="bg-primary text-primary-foreground font-bold">
              تأكيد القرار وتحديث السجل
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
}
