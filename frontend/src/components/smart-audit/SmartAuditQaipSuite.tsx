import React, { useState } from "react";
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  BookOpen,
  Users,
  Cpu,
  BarChart2,
  FileCheck2,
  Compass,
  ArrowRight
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { QaipDomain } from "./smart-audit-types";

interface SmartAuditQaipSuiteProps {
  domains: QaipDomain[];
}

export default function SmartAuditQaipSuite({ domains }: SmartAuditQaipSuiteProps) {
  const [selectedDomainId, setSelectedDomainId] = useState<string>(domains[0]?.domainId || "");

  const activeDomain = domains.find((d) => d.domainId === selectedDomainId) || domains[0];

  // Overall Average Conformance
  const avgConformance = Math.round(
    domains.reduce((sum, d) => sum + d.conformancePercentage, 0) / domains.length
  );

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HEADER & OVERALL CONFORMANCE BANNER */}
      {/* ========================================================================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl border border-border bg-card">
        <div className="space-y-1.5 max-w-2xl">
          <Badge variant="outline" className="text-xs font-bold text-primary border-primary/30 bg-primary/5 flex items-center gap-1.5 w-fit">
            <Award className="w-3.5 h-3.5 text-primary" />
            برنامج توكيد وتحسين الجودة (QAIP) • معايير IIA العالمية 2024
          </Badge>
          <h2 className="text-xl md:text-2xl font-black text-foreground">
            تقييم جودة نشاط المراجعة الداخلية والجاهزية للتقييم الخارجي (EQA)
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            وفق المعيار الدولي 1300: يلتزم رئيس المراجعة التنفيذي بتطوير والحفاظ على برنامج مستمر للجودة يشمل التقييمات الداخلية المستمرة والدورية والتقييم الخارجي المستقل كل 5 سنوات.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-center p-3 rounded-xl border border-primary/20 bg-primary/5">
            <span className="text-xs text-primary font-bold block">معدل المطابقة الإجمالي</span>
            <span className="text-2xl font-black text-foreground">{avgConformance}%</span>
          </div>
          <Badge variant="secondary" className="text-xs font-bold py-2 px-3">
            Generally Conforms (GC)
          </Badge>
        </div>
      </div>

      {/* ========================================================================= */}
      {/* 2. THE 4 PILLARS OF AUDIT MATURITY MODEL */}
      {/* ========================================================================= */}
      <Card className="border-border shadow-xs">
        <CardHeader className="bg-muted/20 border-b border-border p-5">
          <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-primary" />
            نموذج نضج إدارة المراجعة الداخلية (Internal Audit Maturity Model)
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground mt-0.5">
            الانتقال من التفتيش الإجرائي الروتيني إلى الشريك الاستراتيجي ومستشار القيمة الموثوق (Level 4: Managed & Value Driver)
          </CardDescription>
        </CardHeader>

        <CardContent className="p-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Pillar 1 */}
            <div className="p-4 rounded-xl border border-border bg-card space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-foreground">
                <span className="flex items-center gap-1.5">
                  <Compass className="w-4 h-4 text-primary" /> ١. الحوكمة والميثاق
                </span>
                <span className="font-mono text-primary font-bold">96%</span>
              </div>
              <Progress value={96} className="h-1.5" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                تبعية مباشرة للجنة المراجعة، استقلالية كاملة، ميثاق محدث وفق معايير 2024 واجتماعات مغلقة دورية.
              </p>
            </div>

            {/* Pillar 2 */}
            <div className="p-4 rounded-xl border border-border bg-card space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-foreground">
                <span className="flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-info" /> ٢. المنهجية والميدان
                </span>
                <span className="font-mono text-info font-bold">94%</span>
              </div>
              <Progress value={94} className="h-1.5" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                مراجعة مبنية على المخاطر (RBA)، صياغة خماسية للملاحظات (5 C's)، وتتبع صارم لإزالة الأسباب الجذرية.
              </p>
            </div>

            {/* Pillar 3 */}
            <div className="p-4 rounded-xl border border-border bg-card space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-foreground">
                <span className="flex items-center gap-1.5">
                  <Cpu className="w-4 h-4 text-warning" /> ٣. التقنية والتحليلات
                </span>
                <span className="font-mono text-warning font-bold">88%</span>
              </div>
              <Progress value={88} className="h-1.5" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                رقابة مستمرة لحظية، قانون بنفورد لكشف التلاعب، واكتشاف المؤشرات الحمراء وتجزئة الصلاحيات آلياً.
              </p>
            </div>

            {/* Pillar 4 */}
            <div className="p-4 rounded-xl border border-border bg-card space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-foreground">
                <span className="flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-success" /> ٤. الكفاءات والتطوير
                </span>
                <span className="font-mono text-success font-bold">92%</span>
              </div>
              <Progress value={92} className="h-1.5" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                فريق معتمد مهنياً (CIA, CFE, CISA)، التزام بساعات التعليم المهني المستمر (CPE) بحد أدنى 40 ساعة سنوياً.
              </p>
            </div>

          </div>
        </CardContent>
      </Card>

      {/* ========================================================================= */}
      {/* 3. THE 5 DOMAINS OF IIA 2024 STANDARDS */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-foreground flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary" />
            مجالات المعايير المهنية الدولية للمراجعة الداخلية (2024 Global Standards)
          </h3>
          <span className="text-xs text-muted-foreground font-mono">
            5 Domains • 15 Principles • 52 Standards
          </span>
        </div>

        {/* Domain Navigation Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
          {domains.map((d) => {
            const isSelected = d.domainId === selectedDomainId;
            return (
              <button
                key={d.domainId}
                onClick={() => setSelectedDomainId(d.domainId)}
                className={`p-3 rounded-xl border text-right transition-all flex flex-col justify-between gap-1.5 ${
                  isSelected
                    ? "border-primary bg-primary/10 text-primary shadow-xs font-bold ring-2 ring-primary/20"
                    : "border-border bg-card text-muted-foreground hover:bg-muted/50"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <span className="text-2xs font-bold uppercase">{d.domainNumber}</span>
                  <span className="text-xs font-mono font-bold">{d.conformancePercentage}%</span>
                </div>
                <span className="text-xs text-foreground font-semibold line-clamp-2">
                  {d.title.split("(")[0]?.trim()}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Domain Detailed Card */}
        <Card className="border-border shadow-xs overflow-hidden">
          <CardHeader className="bg-muted/20 border-b border-border p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <span className="text-xs font-mono text-muted-foreground block">{activeDomain.englishTitle}</span>
                <CardTitle className="text-lg font-bold text-foreground mt-0.5">
                  {activeDomain.title}
                </CardTitle>
              </div>

              <div className="flex items-center gap-2">
                <Badge variant="outline" className="text-xs font-semibold">
                  {activeDomain.principlesCount} مبادئ • {activeDomain.standardsCount} معايير
                </Badge>
                <Badge
                  variant="outline"
                  className="text-xs font-bold text-success border-success/30 bg-success/5"
                >
                  مطابق بالكامل: {activeDomain.conformancePercentage}%
                </Badge>
              </div>
            </div>
          </CardHeader>

          <CardContent className="p-5 space-y-4">
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
                <span className="text-xs font-bold text-foreground block">
                  المتطلب المعياري الرئيسي (Core Standard Requirement):
                </span>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {activeDomain.keyRequirement}
                </p>
              </div>

              <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-1.5">
                <span className="text-xs font-bold text-primary block">
                  أدلة الإثبات والامتثال الموثقة (Audit Evidence on File):
                </span>
                <p className="text-xs text-foreground/90 leading-relaxed font-medium">
                  {activeDomain.practicalEvidence}
                </p>
              </div>

            </div>

            {/* Periodic Quality Gates Checklist */}
            <div className="p-4 rounded-xl border border-border bg-muted/20 space-y-2.5">
              <span className="text-xs font-bold text-foreground block">
                بوابات الرقابة على الجودة (Quality Gates Checklist):
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <div className="flex items-center gap-2 text-foreground/90">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>المراجعة المستمرة لأوراق العمل قبل الإصدار</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/90">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>استبيان رضا الإدارة الخاضعة للمراجعة</span>
                </div>
                <div className="flex items-center gap-2 text-foreground/90">
                  <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                  <span>ملف التقييم الخارجي المستقل (EQA Readiness)</span>
                </div>
              </div>
            </div>

          </CardContent>
        </Card>
      </div>

    </div>
  );
}
