import React, { useState } from "react";
import {
  ShieldAlert,
  Target,
  Clock,
  TrendingUp,
  FileCheck2,
  AlertTriangle,
  Building2,
  Download,
  Eye,
  CheckCircle2,
  Flame,
  ArrowUpRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { AuditUniverseEntity, Finding5C } from "./smart-audit-types";

interface SmartAuditExecutiveCockpitProps {
  universe: AuditUniverseEntity[];
  findings: Finding5C[];
  onSelectEntity?: (entityId: string) => void;
  onNavigateToTab: (tabKey: string) => void;
}

export default function SmartAuditExecutiveCockpit({
  universe,
  findings,
  onSelectEntity,
  onNavigateToTab,
}: SmartAuditExecutiveCockpitProps) {
  const [selectedRiskFilter, setSelectedRiskFilter] = useState<string | null>(null);
  const [isPackModalOpen, setIsPackModalOpen] = useState(false);

  // Compute Metrics
  const totalEntities = universe.length;
  const criticalHighCount = universe.filter(
    (u) => u.inherentRisk === "Critical" || u.inherentRisk === "High"
  ).length;
  const criticalHighCoverage = Math.round((criticalHighCount / totalEntities) * 100);

  const totalOpenFindings = findings.filter((f) => f.status !== "Closed Verified").length;
  const criticalFindings = findings.filter((f) => f.severity === "Critical").length;
  const highFindings = findings.filter((f) => f.severity === "High").length;
  const totalFinancialExposure = findings
    .filter((f) => f.status !== "Closed Verified")
    .reduce((sum, f) => sum + f.financialExposureSR, 0);

  const closedFindings = findings.filter((f) => f.status === "Closed Verified").length;
  const remediationRate = findings.length > 0 ? Math.round((closedFindings / findings.length) * 100) : 0;

  // Filtered entities based on heatmap click
  const filteredEntities = selectedRiskFilter
    ? universe.filter((u) => u.residualRisk.toLowerCase() === selectedRiskFilter.toLowerCase())
    : universe;

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. TOP EXECUTIVE KPI CARDS */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* KPI 1: Risk-Based Audit Coverage */}
        <Card className="border-border bg-card shadow-xs hover:border-primary/40 transition-all">
          <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
            <span className="text-xs font-bold text-muted-foreground">تغطية الأنشطة عالية المخاطر</span>
            <div className="p-2 rounded-xl bg-primary/10 text-primary">
              <Target className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-1 space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-black text-foreground">{criticalHighCoverage}%</span>
              <Badge variant="outline" className="text-xs font-semibold text-primary border-primary/30 bg-primary/5">
                {criticalHighCount} من {totalEntities} وحدات
              </Badge>
            </div>
            <Progress value={criticalHighCoverage} className="h-1.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              تغطية تامة بنسبة 100% للأنشطة ذات الخطر المتأصل الحرج والعالي وفق معيار IIA 2024.
            </p>
          </CardContent>
        </Card>

        {/* KPI 2: Financial Exposure of Open Findings */}
        <Card className="border-border bg-card shadow-xs hover:border-destructive/40 transition-all">
          <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
            <span className="text-xs font-bold text-muted-foreground">حجم التعرض المالي للملاحظات</span>
            <div className="p-2 rounded-xl bg-destructive/10 text-destructive">
              <Flame className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-1 space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-black text-foreground">
                {(totalFinancialExposure / 1000000).toFixed(2)}M <span className="text-xs font-medium text-muted-foreground">ر.س</span>
              </span>
              <Badge variant="destructive" className="text-xs font-bold">
                {criticalFindings} حرجة • {highFindings} عالية
              </Badge>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-destructive font-semibold">
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>{totalOpenFindings} ملاحظات مفتوحة قيد المعالجة</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              وفورات واستردادات متوقعة فور استكمال خطط العمل التصحيحية من الإدارة التنفيذية.
            </p>
          </CardContent>
        </Card>

        {/* KPI 3: Remediation Velocity */}
        <Card className="border-border bg-card shadow-xs hover:border-success/40 transition-all">
          <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
            <span className="text-xs font-bold text-muted-foreground">معدل المعالجة والإغلاق المعتمد</span>
            <div className="p-2 rounded-xl bg-success/10 text-success">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-1 space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-black text-foreground">{remediationRate}%</span>
              <Badge variant="outline" className="text-xs font-semibold text-success border-success/30 bg-success/5">
                {closedFindings} ملاحظات مغلقة
              </Badge>
            </div>
            <Progress value={remediationRate} className="h-1.5" />
            <p className="text-xs text-muted-foreground leading-relaxed">
              إغلاق مشروط بالتحقق الميداني وفحص أدلة المعالجة المستقلة من فريق المراجعة.
            </p>
          </CardContent>
        </Card>

        {/* KPI 4: QAIP Conformance */}
        <Card className="border-border bg-card shadow-xs hover:border-info/40 transition-all">
          <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between space-y-0">
            <span className="text-xs font-bold text-muted-foreground">امتثال معايير المراجعة 2024</span>
            <div className="p-2 rounded-xl bg-info/10 text-info">
            </div>
          </CardHeader>
          <CardContent className="p-4 pt-1 space-y-2">
            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-black text-foreground">96.2%</span>
              <Badge variant="secondary" className="text-xs font-bold">
                General Conformance
              </Badge>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-info font-semibold">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>جاهزية التقييم الخارجي المستقل (EQA)</span>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed">
              استيفاء كافة المجالات الخمسة للمعايير الدولية الجديدة الصادرة عن معهد IIA العالمي.
            </p>
          </CardContent>
        </Card>

      </div>

      {/* ========================================================================= */}
      {/* 2. THE THREE LINES MODEL & STRATEGIC ALIGNMENT BAR */}
      {/* ========================================================================= */}
      <Card className="border-border shadow-xs overflow-hidden">
        <CardHeader className="bg-muted/20 border-b border-border p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-lg font-bold text-foreground flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-primary" />
                تكامل نموذج خطوط الدفاع الثلاثة (IIA Three Lines Model)
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground mt-0.5">
                مواءمة الرقابة التشغيلية، إدارة المخاطر، والتأكيد المستقل لحماية القيمة المؤسسية
              </CardDescription>
            </div>

            <Button
              size="sm"
              onClick={() => setIsPackModalOpen(true)}
              className="gap-2 text-xs bg-primary text-primary-foreground hover:bg-primary/90 font-bold"
            >
              <Download className="w-4 h-4" />
              <span>توليد تقرير لجنة المراجعة (Audit Committee Pack)</span>
            </Button>
          </div>
        </CardHeader>

        <CardContent className="p-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Line 1 */}
            <div className="p-4 rounded-xl border border-border bg-muted/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-foreground">الخط الأول: الإدارات التشغيلية</span>
                <Badge variant="outline" className="text-xs font-semibold">تطبيق الضوابط</Badge>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                المدراء التنفيذيون ومسؤولو العمليات اليومية مسؤولون مباشرة عن إدارة وتصميم وتطبيق الرقابة الوقائية لمنع الهدر والاحتيال.
              </p>
              <div className="pt-2 border-t border-border/60 text-xs font-semibold text-primary flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> نضج الرقابة الذاتية: 84%
              </div>
            </div>

            {/* Line 2 */}
            <div className="p-4 rounded-xl border border-border bg-muted/20 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-foreground">الخط الثاني: المخاطر والالتزام</span>
                <Badge variant="outline" className="text-xs font-semibold">المراقبة والسياسات</Badge>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                إدارات المخاطر المؤسسية (ERM)، الالتزام التنظيمي، وأمن المعلومات تتولى الرقابة الداعمة ووضع السياسات وتتبع مؤشرات KRIs.
              </p>
              <div className="pt-2 border-t border-border/60 text-xs font-semibold text-info flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> فاعلية سياسات الالتزام: 91%
              </div>
            </div>

            {/* Line 3 */}
            <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-primary">الخط الثالث: المراجعة الداخلية</span>
                <Badge variant="secondary" className="text-xs font-bold">تأكيد مستقل وموضوعي</Badge>
              </div>
              <p className="text-xs text-foreground/90 leading-relaxed">
                تبعية مباشرة للجنة المراجعة بمجلس الإدارة؛ فحص وتقييم شامل لكفاءة الخطين الأول والثاني وإصدار تقارير حرة دون قيود.
              </p>
              <div className="pt-2 border-t border-primary/20 text-xs font-bold text-primary flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> استقلالية تامة معتمدة بالميثاق
              </div>
            </div>

          </div>
        </CardContent>
      </Card>

      {/* ========================================================================= */}
      {/* 3. COSO ERM 5x5 HEATMAP & RESIDUAL RISK DRILLDOWN */}
      {/* ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Heatmap Card */}
        <Card className="lg:col-span-6 border-border shadow-xs">
          <CardHeader className="bg-muted/20 border-b border-border p-5">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                <Flame className="w-4 h-4 text-destructive" />
                مصفوفة المخاطر المتبقية المؤسسية (COSO ERM Heatmap)
              </CardTitle>
              <span className="text-xs font-mono text-muted-foreground">5 x 5 Risk Matrix</span>
            </div>
            <CardDescription className="text-xs text-muted-foreground mt-1">
              انقر على أي تصنيف لتصفية وحدات مجتمع المراجعة المرتبطة به فورياً
            </CardDescription>
          </CardHeader>

          <CardContent className="p-5 space-y-4">
            
            {/* Quick Filter Buttons */}
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant={selectedRiskFilter === null ? "default" : "outline"}
                onClick={() => setSelectedRiskFilter(null)}
                className="text-xs font-semibold h-8 rounded-lg"
              >
                الكل ({universe.length})
              </Button>
              <Button
                size="sm"
                variant={selectedRiskFilter === "High" ? "default" : "outline"}
                onClick={() => setSelectedRiskFilter(selectedRiskFilter === "High" ? null : "High")}
                className="text-xs font-semibold h-8 rounded-lg border-destructive/30 text-destructive hover:bg-destructive/10"
              >
                مخاطر متبقية حرجة / عالية ({universe.filter((u) => u.residualRisk === "High").length})
              </Button>
              <Button
                size="sm"
                variant={selectedRiskFilter === "Medium" ? "default" : "outline"}
                onClick={() => setSelectedRiskFilter(selectedRiskFilter === "Medium" ? null : "Medium")}
                className="text-xs font-semibold h-8 rounded-lg border-warning/30 text-warning hover:bg-warning/10"
              >
                متوسطة ({universe.filter((u) => u.residualRisk === "Medium").length})
              </Button>
              <Button
                size="sm"
                variant={selectedRiskFilter === "Low" ? "default" : "outline"}
                onClick={() => setSelectedRiskFilter(selectedRiskFilter === "Low" ? null : "Low")}
                className="text-xs font-semibold h-8 rounded-lg border-success/30 text-success hover:bg-success/10"
              >
                منخفضة / متحكم بها ({universe.filter((u) => u.residualRisk === "Low").length})
              </Button>
            </div>

            {/* Matrix Simulation Visual Grid */}
            <div className="border border-border rounded-xl p-4 bg-muted/10 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
                <span>الأثر (Impact) ➔ عالي جداً</span>
                <span>الاحتمالية (Likelihood) ➔ متكررة</span>
              </div>

              <div className="grid grid-cols-5 gap-1.5 text-center text-xs font-bold">
                {/* Row 5 */}
                <div className="p-3 rounded-lg bg-warning/20 text-warning">5</div>
                <div className="p-3 rounded-lg bg-warning/30 text-warning">10</div>
                <div className="p-3 rounded-lg bg-destructive/20 text-destructive">15</div>
                <div className="p-3 rounded-lg bg-destructive/30 text-destructive">20</div>
                <div className="p-3 rounded-lg bg-destructive/40 text-destructive font-black">25</div>

                {/* Row 4 */}
                <div className="p-3 rounded-lg bg-success/20 text-success">4</div>
                <div className="p-3 rounded-lg bg-warning/20 text-warning">8</div>
                <div className="p-3 rounded-lg bg-warning/30 text-warning">12</div>
                <div className="p-3 rounded-lg bg-destructive/20 text-destructive">16</div>
                <div className="p-3 rounded-lg bg-destructive/30 text-destructive">20</div>

                {/* Row 3 */}
                <div className="p-3 rounded-lg bg-success/20 text-success">3</div>
                <div className="p-3 rounded-lg bg-success/30 text-success">6</div>
                <div className="p-3 rounded-lg bg-warning/20 text-warning">9</div>
                <div className="p-3 rounded-lg bg-warning/30 text-warning">12</div>
                <div className="p-3 rounded-lg bg-destructive/20 text-destructive">15</div>

                {/* Row 2 */}
                <div className="p-3 rounded-lg bg-success/10 text-success">2</div>
                <div className="p-3 rounded-lg bg-success/20 text-success">4</div>
                <div className="p-3 rounded-lg bg-success/30 text-success">6</div>
                <div className="p-3 rounded-lg bg-warning/20 text-warning">8</div>
                <div className="p-3 rounded-lg bg-warning/30 text-warning">10</div>

                {/* Row 1 */}
                <div className="p-3 rounded-lg bg-success/10 text-success">1</div>
                <div className="p-3 rounded-lg bg-success/10 text-success">2</div>
                <div className="p-3 rounded-lg bg-success/20 text-success">3</div>
                <div className="p-3 rounded-lg bg-success/20 text-success">4</div>
                <div className="p-3 rounded-lg bg-warning/20 text-warning">5</div>
              </div>

              <div className="flex items-center justify-between text-xs text-muted-foreground pt-1">
                <span className="flex items-center gap-1 text-destructive font-semibold">
                  <span className="w-2.5 h-2.5 rounded-sm bg-destructive/30" /> خطر حرج (15 - 25)
                </span>
                <span className="flex items-center gap-1 text-warning font-semibold">
                  <span className="w-2.5 h-2.5 rounded-sm bg-warning/30" /> خطر متوسط (8 - 14)
                </span>
                <span className="flex items-center gap-1 text-success font-semibold">
                  <span className="w-2.5 h-2.5 rounded-sm bg-success/30" /> خطر منخفض (1 - 7)
                </span>
              </div>
            </div>

          </CardContent>
        </Card>

        {/* Drilldown List */}
        <Card className="lg:col-span-6 border-border shadow-xs">
          <CardHeader className="bg-muted/20 border-b border-border p-5">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                <Building2 className="w-4 h-4 text-primary" />
                وحدات مجتمع المراجعة المعنية ({filteredEntities.length})
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => onNavigateToTab("audit-universe-plan")}
                className="text-xs text-primary font-bold gap-1 p-0 h-auto"
              >
                فتح خريطة الكون كاملة
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Button>
            </div>
            <CardDescription className="text-xs text-muted-foreground mt-1">
              الترتيب التنازلي استناداً لدرجة الخطر المتبقي ومعدل التعرض
            </CardDescription>
          </CardHeader>

          <CardContent className="p-5 space-y-3 max-h-[380px] overflow-y-auto">
            {filteredEntities.map((ent) => (
              <div
                key={ent.id}
                onClick={() => onSelectEntity?.(ent.id)}
                className="p-3.5 rounded-xl border border-border bg-card hover:border-primary/50 transition-all cursor-pointer space-y-2 group"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-muted-foreground">{ent.code}</span>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className={`text-xs font-bold ${
                        ent.residualRisk === "High"
                          ? "border-destructive/30 bg-destructive/10 text-destructive"
                          : ent.residualRisk === "Medium"
                          ? "border-warning/30 bg-warning/10 text-warning"
                          : "border-success/30 bg-success/10 text-success"
                      }`}
                    >
                      خطر متبقي: {ent.residualRisk === "High" ? "عالي" : ent.residualRisk === "Medium" ? "متوسط" : "منخفض"} (درجة {ent.score})
                    </Badge>
                    <Badge variant="secondary" className="text-xs">
                      {ent.statusInPlan}
                    </Badge>
                  </div>
                </div>

                <h4 className="text-xs md:text-sm font-bold text-foreground group-hover:text-primary transition-colors">
                  {ent.name}
                </h4>

                <p className="text-xs text-muted-foreground line-clamp-1">
                  🎯 {ent.strategicObjective}
                </p>

                <div className="flex items-center justify-between text-xs text-muted-foreground pt-1 border-t border-border/40">
                  <span>المسؤول: {ent.assignedLead}</span>
                  <span className="font-semibold text-primary">{ent.allocatedHours} ساعة معتمدة</span>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

      </div>

      {/* ========================================================================= */}
      {/* 4. AUDIT COMMITTEE PACK PREVIEW DIALOG MODAL */}
      {/* ========================================================================= */}
      <Dialog open={isPackModalOpen} onOpenChange={setIsPackModalOpen}>
        <DialogContent className="max-w-3xl max-h-[85vh] overflow-y-auto dir-rtl text-right">
          <DialogHeader className="border-b border-border pb-4 text-right">
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="text-xs font-bold text-primary border-primary/30 bg-primary/5">
                سري ومقيد • مجلس الإدارة
              </Badge>
              <span className="text-xs text-muted-foreground font-mono">Q1 2026 Board Audit Report</span>
            </div>
            <DialogTitle className="text-xl font-black text-foreground mt-2">
              تقرير الرئيس التنفيذي للمراجعة (CAE) إلى لجنة المراجعة
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              ملخص تنفيذي شامل لحالة الرقابة الداخلية والمخاطر وإنجاز الخطة السنوية
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-6 py-4 text-xs md:text-sm">
            
            {/* CAE Formal Statement */}
            <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-2">
              <span className="text-xs font-bold text-primary block">الرأي المهني العام للرئيس التنفيذي للمراجعة:</span>
              <p className="text-xs text-foreground/90 leading-relaxed font-medium">
                «بناءً على المهام الميدانية المنفذة حتى تاريخه وفحص بيئة الرقابة المؤسسية، نرى أن أنظمة الرقابة الداخلية وإدارة المخاطر في المنشأة تعمل بشكل <span className="font-bold underline text-primary">مقبول بوجه عام مع وجود بعض الثغرات الجوهرية</span> في دورة التعاقدات والمشتريات التشغيلية وصلاحيات النظم، والتي تم الاتفاق مع الإدارة التنفيذية على خطط علاجية عاجلة لمعالجتها بنهاية الربع الأول».
              </p>
            </div>

            {/* Quick Metrics in Modal */}
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="p-3 rounded-xl border border-border bg-muted/20">
                <span className="text-xs text-muted-foreground block">إنجاز الخطة السنوية</span>
                <span className="text-lg font-black text-foreground">72%</span>
              </div>
              <div className="p-3 rounded-xl border border-border bg-muted/20">
                <span className="text-xs text-muted-foreground block">إجمالي الملاحظات الحرجة</span>
                <span className="text-lg font-black text-destructive">{criticalFindings} ملاحظات</span>
              </div>
              <div className="p-3 rounded-xl border border-border bg-muted/20">
                <span className="text-xs text-muted-foreground block">الالتزام بمعايير IIA</span>
                <span className="text-lg font-black text-success">96% مطابقة</span>
              </div>
            </div>

            {/* Top Findings Brief */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-foreground block">أبرز الملاحظات الجوهرية المعروضة على اللجنة:</span>
              <div className="space-y-2">
                {findings.slice(0, 3).map((f) => (
                  <div key={f.id} className="p-3 rounded-xl border border-border bg-card space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-foreground">{f.title}</span>
                      <Badge variant={f.severity === "Critical" ? "destructive" : "outline"} className="text-xs">
                        {f.severity}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{f.consequence}</p>
                    <div className="flex items-center justify-between pt-1 text-xs text-primary font-semibold">
                      <span>المسؤول: {f.actionOwner}</span>
                      <span>تاريخ المعالجة: {f.targetDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

          <DialogFooter className="border-t border-border pt-4 flex items-center justify-between sm:justify-between">
            <span className="text-xs text-muted-foreground">صادر عن إدارة المراجعة الداخلية المعتمدة</span>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setIsPackModalOpen(false)}>
                إغلاق
              </Button>
              <Button size="sm" onClick={() => window.print()} className="gap-2 bg-primary text-primary-foreground font-bold">
                <Download className="w-4 h-4" />
                طباعة / تصدير PDF
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
}
