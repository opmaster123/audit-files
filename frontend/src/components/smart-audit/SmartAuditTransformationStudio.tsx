import React, { useState } from "react";
import {
  Building2,
  Compass,
  Rocket,
  ShieldCheck,
  TrendingUp,
  Workflow,
  CheckCircle2,
  Layers,
  Users,
  Briefcase,
  Scale,
  Award,
  ArrowRight,
  Download,
  Sliders,
  Check,
  ChevronDown,
  HelpCircle,
  FileText
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type OperatingMode = "SETUP_FROM_SCRATCH" | "MATURITY_UPLIFT" | "CO_SOURCING";
export type IndustrySector = "LISTED_CMA" | "FINANCIAL_SAMA" | "SMES_FAMILY" | "INDUSTRIAL" | "HEALTHCARE" | "PUBLIC_SECTOR";
export type CompanyScale = "SME_LEAN" | "MEDIUM_LARGE" | "HOLDING_GROUP";

interface SmartAuditTransformationStudioProps {
  onNavigateToTab?: (tabKey: string) => void;
}

export default function SmartAuditTransformationStudio({
  onNavigateToTab,
}: SmartAuditTransformationStudioProps) {
  const [operatingMode, setOperatingMode] = useState<OperatingMode>("SETUP_FROM_SCRATCH");
  const [selectedSector, setSelectedSector] = useState<IndustrySector>("LISTED_CMA");
  const [selectedScale, setSelectedScale] = useState<CompanyScale>("MEDIUM_LARGE");

  // Checklist completion states for the 5-phase setup roadmap
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({
    "c1": true,
    "c2": true,
    "c3": false,
    "c4": false,
    "c5": false,
  });

  const toggleStep = (stepKey: string) => {
    setCompletedSteps(prev => ({ ...prev, [stepKey]: !prev[stepKey] }));
  };

  const completedCount = Object.values(completedSteps).filter(Boolean).length;
  const progressPercent = Math.round((completedCount / 5) * 100);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. STRATEGIC VISION & CORE QUESTION BANNER */}
      {/* ========================================================================= */}
      <Card className="border-border bg-gradient-to-r from-card via-card to-primary/5 shadow-xs overflow-hidden">
        <CardHeader className="p-6 md:p-8 border-b border-border space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Badge variant="outline" className="px-3.5 py-1 text-xs font-bold rounded-full border-primary/30 bg-primary/5 text-primary flex items-center gap-2">
              الرؤية الاستراتيجية ومعمارية التحول المؤسسي
            </Badge>
            <span className="text-xs font-mono text-muted-foreground">Strategic Operating Architecture</span>
          </div>

          <CardTitle className="text-2xl md:text-3xl font-black text-foreground leading-tight">
            كيف تحول المراجعة الداخلية من اجتهاد فردي إلى نظام مؤسسي متكامل؟
          </CardTitle>

          <CardDescription className="text-xs md:text-sm text-muted-foreground leading-relaxed max-w-4xl">
            منصة رقمية موحدة تساعد المؤسسات على <strong className="text-foreground">تأسيس إدارة مراجعة داخلية من الصفر</strong>، أو <strong className="text-foreground">تطوير ورفع نضج إدارة قائمة</strong>، أو <strong className="text-foreground">إدارة خدمات الاستعانة الخارجية (Outsourcing & Co-sourcing)</strong>؛ وفق معايير IIA 2024 العالمية وأطر COSO ERM ومحددات الحوكمة المحلية.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-6 md:p-8 space-y-6">
          
          {/* The Core Question Callout */}
          <div className="p-5 rounded-2xl border border-primary/20 bg-primary/5 space-y-3">
            <div className="flex items-center gap-2 text-primary font-bold text-sm">
              <Compass className="w-5 h-5 flex-shrink-0" />
              السؤال الاستراتيجي الجوهري للمنصة:
            </div>
            <p className="text-sm md:text-base text-foreground font-bold leading-relaxed">
              «كيف يمكن تحويل المراجعة الداخلية من نشاط يعتمد على الخبرة الفردية والملفات المتفرقة إلى نظام مؤسسي متكامل، موثق، قائم على المخاطر، وقادر على تقديم تأكيد مستقل وموضوعي لمجلس الإدارة ولجنة المراجعة؟»
            </p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              الإجابة تكمن في توحيد المنهجية (Methodology)، وأتمتة مسار العمل (Workflow)، وحوكمة الأدلة وسجل التحقق (Evidence Chain)، وصياغة التوصيات وفق معيار الأسباب الجذرية (5 C's).
            </p>
          </div>

          {/* Operating Mode Selector */}
          <div className="space-y-3">
            <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground block">
              اختر مسار التشغيل المؤسسي المناسب لمنشأتك:
            </span>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              
              {/* Mode 1 */}
              <button
                onClick={() => setOperatingMode("SETUP_FROM_SCRATCH")}
                className={`p-4 rounded-xl border text-right transition-all flex flex-col justify-between gap-3 ${
                  operatingMode === "SETUP_FROM_SCRATCH"
                    ? "border-primary bg-primary/10 text-primary ring-2 ring-primary/20 shadow-xs font-bold"
                    : "border-border bg-card text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="p-2 rounded-lg bg-background border border-current">
                    <Rocket className="w-4 h-4 text-primary" />
                  </div>
                  <Badge variant="outline" className="text-2xs font-semibold">المسار الأول</Badge>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">تأسيس إدارة من الصفر (Greenfield Setup)</h4>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    بناء إدارة المراجعة خطوة بخطوة: الميثاق، الهيكل، لائحة الصلاحيات، كون المراجعة، وأول خطة سنوية.
                  </p>
                </div>
                <span className="text-2xs text-primary font-bold">يناسب: الشركات النامية، المنشآت المتحولة للإدراج، SMEs</span>
              </button>

              {/* Mode 2 */}
              <button
                onClick={() => setOperatingMode("MATURITY_UPLIFT")}
                className={`p-4 rounded-xl border text-right transition-all flex flex-col justify-between gap-3 ${
                  operatingMode === "MATURITY_UPLIFT"
                    ? "border-primary bg-primary/10 text-primary ring-2 ring-primary/20 shadow-xs font-bold"
                    : "border-border bg-card text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="p-2 rounded-lg bg-background border border-current">
                    <TrendingUp className="w-4 h-4 text-info" />
                  </div>
                  <Badge variant="outline" className="text-2xs font-semibold">المسار الثاني</Badge>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">تطوير ورفع نضج إدارة قائمة (Maturity Uplift)</h4>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    التحول من التفتيش التقليدي إلى المراجعة الذكية القائمة على المخاطر والرقابة المستمرة والذكاء الاصطناعي.
                  </p>
                </div>
                <span className="text-2xs text-info font-bold">يناسب: الإدارات الراغبة في التوافق مع معايير IIA 2024 وجاهزية EQA</span>
              </button>

              {/* Mode 3 */}
              <button
                onClick={() => setOperatingMode("CO_SOURCING")}
                className={`p-4 rounded-xl border text-right transition-all flex flex-col justify-between gap-3 ${
                  operatingMode === "CO_SOURCING"
                    ? "border-primary bg-primary/10 text-primary ring-2 ring-primary/20 shadow-xs font-bold"
                    : "border-border bg-card text-muted-foreground hover:bg-muted/40"
                }`}
              >
                <div className="flex items-center justify-between w-full">
                  <div className="p-2 rounded-lg bg-background border border-current">
                    <Briefcase className="w-4 h-4 text-warning" />
                  </div>
                  <Badge variant="outline" className="text-2xs font-semibold">المسار الثالث</Badge>
                </div>
                <div>
                  <h4 className="text-sm font-bold text-foreground">الاستعانة الخارجية والمشتركة (Co-sourcing)</h4>
                  <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                    منظومة تشغيل موحدة للمكاتب الاستشارية لإدارة مراجعات العملاء، أو للشركات المستعينة بمراجعين متخصصين.
                  </p>
                </div>
                <span className="text-2xs text-warning font-bold">يناسب: مكاتب الاستشارات، تدقيق الأمن السيبراني، الشركات بدون كادر كامل</span>
              </button>

            </div>

            {/* Direct Launcher to Unit 1 */}
            {operatingMode === "SETUP_FROM_SCRATCH" && onNavigateToTab && (
              <div className="mt-4 p-4 rounded-2xl border border-primary/30 bg-primary/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 animate-in fade-in">
                <div className="space-y-0.5">
                  <h5 className="text-xs md:text-sm font-bold text-foreground flex items-center gap-2">
                    <Rocket className="w-4 h-4 text-primary" />
                    جاهز لبدء التأسيس الفعلي وإعداد المستندات الـ 11 المخصصة؟
                  </h5>
                  <p className="text-2xs text-muted-foreground">
                    استخدم استبيان المنشأة التفاعلي، خطة الـ 90 يوماً الأولى، ومحضر إعلان الجاهزية التشغيلية في «الوحدة الأولى».
                  </p>
                </div>
                <Button
                  size="sm"
                  onClick={() => onNavigateToTab("greenfield")}
                  className="text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90 gap-1.5 shadow-2xs whitespace-nowrap"
                >
                  <Rocket className="w-3.5 h-3.5" />
                  الانتقال للوحدة الأولى (Greenfield)
                </Button>
              </div>
            )}

          </div>

        </CardContent>
      </Card>

      {/* ========================================================================= */}
      {/* 2. SECTOR & ENTERPRISE SCALE CUSTOMIZER */}
      {/* ========================================================================= */}
      <Card className="border-border shadow-xs">
        <CardHeader className="bg-muted/20 border-b border-border p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                <Sliders className="w-4 h-4 text-primary" />
                محرك التخصيص بحسب طبيعة القطاع وحجم المؤسسة واللوائح
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground mt-0.5">
                تكييف الإجراءات ونطاق الفحص وقوالب الـ RCM تلقائياً وفق البيئة التنظيمية الخاصة بك
              </CardDescription>
            </div>
            <Badge variant="outline" className="text-xs font-semibold bg-background">
              نظام تكيفي متعدد القطاعات
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="p-5 space-y-6">
          
          {/* Sector Selector */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-foreground block">١. طبيعة القطاع والبيئة التنظيمية الحاكمة:</span>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
              {[
                { key: "LISTED_CMA", label: "الشركات المدرجة (تداول)", sub: "لوائح هيئة السوق المالية CMA" },
                { key: "FINANCIAL_SAMA", label: "البنوك والتأمين والتمويل", sub: "تعليمات البنك المركزي SAMA" },
                { key: "SMES_FAMILY", label: "الشركات العائلية و SMEs", sub: "حوكمة تناسبية ورشيدة" },
                { key: "INDUSTRIAL", label: "القطاع الصناعي وسلاسل الإمداد", sub: "كفاءة الإنتاج وإدارة المخزون" },
                { key: "HEALTHCARE", label: "القطاع الصحي والمستشفيات", sub: "سلامة المرضى واعتمادات CBAHI" },
                { key: "PUBLIC_SECTOR", label: "الهيئات والجهات الحكومية", sub: "الديوان العام للمحاسبة والنزاهة" },
              ].map((sec) => (
                <button
                  key={sec.key}
                  onClick={() => setSelectedSector(sec.key as IndustrySector)}
                  className={`p-3 rounded-xl border text-right transition-all flex flex-col justify-between text-xs ${
                    selectedSector === sec.key
                      ? "border-primary bg-primary/10 text-primary font-bold shadow-2xs"
                      : "border-border bg-card text-muted-foreground hover:bg-muted/50"
                  }`}
                >
                  <span className="font-bold text-foreground block leading-snug">{sec.label}</span>
                  <span className="text-2xs text-muted-foreground mt-1 line-clamp-1">{sec.sub}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Scale Selector */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-foreground block">٢. حجم المؤسسة ونموذج الموارد التدقيقية:</span>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {[
                {
                  key: "SME_LEAN",
                  title: "منشأة صغيرة / متوسطة (Lean IA)",
                  desc: "مراجع داخلي وحيد أو فريق مصغر مع استعانة خارجية جزئية. تركيز على مخاطر السيولة، الفصل بين المهام، وتفادي الاختلاس المالي.",
                },
                {
                  key: "MEDIUM_LARGE",
                  title: "مؤسسة متوسطة إلى كبيرة (Standard IA)",
                  desc: "فريق مراجعة مكون من 3 إلى 8 مراجعين، خريطة كون مراجعة متكاملة، لجان مراجعة مفعلة، وخطة سنوية مبنية على المخاطر.",
                },
                {
                  key: "HOLDING_GROUP",
                  title: "مجموعة قابضة ومتعددة الشركات (Enterprise)",
                  desc: "حوكمة مركزية للشركات التابعة، مراجعات تشغيلية متزامنة، تقارير موحدة لمجلس الإدارة، ورقابة مستمرة مؤتمتة.",
                },
              ].map((sc) => (
                <button
                  key={sc.key}
                  onClick={() => setSelectedScale(sc.key as CompanyScale)}
                  className={`p-3.5 rounded-xl border text-right transition-all space-y-1 text-xs ${
                    selectedScale === sc.key
                      ? "border-primary bg-primary/10 text-primary ring-1 ring-primary/20 shadow-2xs font-bold"
                      : "border-border bg-card text-muted-foreground hover:bg-muted/50"
                  }`}
                >
                  <span className="text-xs font-bold text-foreground block">{sc.title}</span>
                  <p className="text-2xs text-muted-foreground leading-relaxed">{sc.desc}</p>
                </button>
              ))}
            </div>
          </div>

        </CardContent>
      </Card>

      {/* ========================================================================= */}
      {/* 3. INTERACTIVE 5-PHASE INSTITUTIONAL SETUP ROADMAP */}
      {/* ========================================================================= */}
      <Card className="border-border shadow-xs">
        <CardHeader className="bg-muted/20 border-b border-border p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
                <Workflow className="w-4 h-4 text-primary" />
                خارطة الطريق التنفيذية لتأسيس وتأهيل إدارة المراجعة (Setup Roadmap)
              </CardTitle>
              <CardDescription className="text-xs text-muted-foreground mt-0.5">
                مراحل التأسيس الخمس المعيارية المعتمدة لتحويل الوظيفة إلى قطاع حوكمة فعال
              </CardDescription>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground font-semibold">معدل الإنجاز التأسيسي:</span>
              <Badge variant="outline" className="text-xs font-bold text-primary border-primary/30 bg-primary/5">
                {progressPercent}% مكتمل ({completedCount} من 5 مراحل)
              </Badge>
            </div>
          </div>
        </CardHeader>

        <CardContent className="p-5 space-y-4">
          <Progress value={progressPercent} className="h-2 mb-4" />

          <div className="space-y-3">
            {[
              {
                id: "c1",
                phaseNum: "المرحلة الأولى",
                title: "التأسيس التشريعي والحوكمة (Charter & Reporting Line)",
                desc: "صياغة واعتماد ميثاق المراجعة الداخلية (Internal Audit Charter) وميثاق لجنة المراجعة من مجلس الإدارة، وتأكيد التبعية الوظيفية المستقلة.",
                deliverable: "ميثاق المراجعة المعتمد من مجلس الإدارة ولائحة الصلاحيات (DOA)",
              },
              {
                id: "c2",
                phaseNum: "المرحلة الثانية",
                title: "حصر كون المراجعة وتقييم المخاطر (Universe & ERM)",
                desc: "بناء سجل مجتمع المراجعة الشامل (Audit Universe)، وتقييم المخاطر المتأصلة والضوابط لتحديد الخطر المتبقي وترتيب الأولويات.",
                deliverable: "وثيقة كون المراجعة والمصفوفة الحرارية (5x5 Heatmap)",
              },
              {
                id: "c3",
                phaseNum: "المرحلة الثالثة",
                title: "دليل السياسات وأوراق العمل المعيارية (Methodology & Templates)",
                desc: "إعداد دليل سياسات وإجراءات المراجعة، ونماذج أوراق العمل الإلكترونية (Working Papers)، ومعيار الصياغة الخماسية (5 C's).",
                deliverable: "دليل المنهجية التشغيلي ومكتبة مصفوفات المخاطر والضوابط (RCM)",
              },
              {
                id: "c4",
                phaseNum: "المرحلة الرابعة",
                title: "تطوير كفاءات الفريق وموازنة الموارد (Staffing & Capacity)",
                desc: "تحديد متطلبات الكادر الوظيفي (In-House vs Co-sourcing)، وجدول المهارات المهنية (CIA, CISA, CFE)، وموازنة الساعات التدقيقية المتاحة.",
                deliverable: "مصفوفة جدارات الفريق وخطة التدريب المهني المستمر (CPE)",
              },
              {
                id: "c5",
                phaseNum: "المرحلة الخامسة",
                title: "إطلاق الخطة السنوية وبرنامج الجودة المستمر (Plan & QAIP Launch)",
                desc: "اعتماد الخطة السنوية الأولى المبنية على المخاطر من لجنة المراجعة، وتفعيل برنامج توكيد وتحسين الجودة (QAIP) المستمر.",
                deliverable: "الخطة السنوية المعتمدة ونظام المتابعة الربع سنوي للمجلس",
              },
            ].map((step) => {
              const isDone = completedSteps[step.id];

              return (
                <div
                  key={step.id}
                  onClick={() => toggleStep(step.id)}
                  className={`p-4 rounded-xl border transition-all cursor-pointer flex flex-col md:flex-row items-start md:items-center justify-between gap-3 ${
                    isDone
                      ? "border-success/30 bg-success/5 shadow-2xs"
                      : "border-border bg-card hover:bg-muted/30"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`w-6 h-6 rounded-full border flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5 ${
                        isDone
                          ? "bg-success text-success-foreground border-success"
                          : "border-muted-foreground text-muted-foreground"
                      }`}
                    >
                      {isDone ? <Check className="w-3.5 h-3.5" /> : step.id.slice(1)}
                    </div>

                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-2xs font-semibold">
                          {step.phaseNum}
                        </Badge>
                        <h4 className="text-xs md:text-sm font-bold text-foreground">
                          {step.title}
                        </h4>
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        {step.desc}
                      </p>
                      <div className="text-2xs text-primary font-semibold pt-1">
                        📦 المخرج المؤسسي الإلزامي: {step.deliverable}
                      </div>
                    </div>
                  </div>

                  <Badge
                    variant={isDone ? "secondary" : "outline"}
                    className={`text-xs font-semibold self-end md:self-center ${
                      isDone ? "text-success border-success/30 bg-success/10 font-bold" : ""
                    }`}
                  >
                    {isDone ? "تم الاستيفاء والتفعيل" : "قيد التنفيذ والاعتماد"}
                  </Badge>
                </div>
              );
            })}
          </div>

        </CardContent>
      </Card>

      {/* ========================================================================= */}
      {/* 4. THE TRANSFORMATION MATRIX: BEFORE VS. AFTER */}
      {/* ========================================================================= */}
      <Card className="border-border shadow-xs overflow-hidden">
        <CardHeader className="bg-muted/20 border-b border-border p-5">
          <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
            <Scale className="w-4 h-4 text-primary" />
            مصفوفة المقارنة التحويلية: من الخبرة الفردية المتفرقة إلى المنظومة المؤسسية
          </CardTitle>
          <CardDescription className="text-xs text-muted-foreground mt-0.5">
            كيف تعيد المنصة هندسة المراجعة الداخلية لتقدم تأكيداً موضوعياً قابلاً للدفاع أمام المجلس؟
          </CardDescription>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-muted/30 border-b border-border text-muted-foreground font-bold">
                <tr>
                  <th className="p-3.5 w-1/4">محور الممارسة</th>
                  <th className="p-3.5 w-3/8 text-destructive">الوضع التقليدي (الخبرة الفردية والملفات المتفرقة)</th>
                  <th className="p-3.5 w-3/8 text-primary">الوضع المؤسسي الذكي (منظومة Smart Audit GRC)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {[
                  {
                    axis: "١. تخطيط نطاق المراجعة",
                    before: "اختيار عشوائي للأنشطة استناداً لما يفضله المراجع أو التركيز المكرر على فواتير القرطاسية والضيافة البسيطة.",
                    after: "كون مراجعة شامل (Audit Universe) مربوط بأهداف المنشأة الاستراتيجية ومرتب بحسب الخطر المتبقي (COSO ERM).",
                  },
                  {
                    axis: "٢. فحص الضوابط الرقابية",
                    before: "القفز المباشر لفحص الأوراق وتدقيق التواقيع الروتينية دون فحص ما إذا كان تصميم الضابط يحمي من الخطر أصلاً.",
                    after: "منهجية الـ 7 خطوات: تقييم سلامة التصميم (Design Check) أولاً قبل هدر ساعات العمل في اختبارات ميدانية لضابط معيب.",
                  },
                  {
                    axis: "٣. حجم العينات والاختبار",
                    before: "عينات انتقائية غير مدروسة (مثلاً 5 فواتير بالصدفة) تعطي انطباعاً زائفاً بالأمان أو تظلم الموظف في خطأ نادر.",
                    after: "حاسبة إحصائية معيارية (Attribute Sampling) بنسب ثقة 95% وفق أطر AICPA و IIA لتمثيل الفترة بالكامل.",
                  },
                  {
                    axis: "٤. إدارة الأدلة والتوثيق",
                    before: "مستندات ورقية ومجلدات حاسوبية مبعثرة قابلة للضياع أو التعديل والإنكار في اجتماعات لجنة المراجعة.",
                    after: "خزينة أدلة رقمية مشفرة ببصمة SHA-256 وسلسلة حيازة موثقة زمنياً مرتبطة بأوراق عمل إلكترونية غير قابلة للتلاعب.",
                  },
                  {
                    axis: "٥. صياغة الملاحظات والنتائج",
                    before: "عبارات لوم شخصية سطحية مثل «لوحظ إهمال الموظف» بدون معيار واضح وبدون تشخيص السبب الجذري، فترفضها الإدارة.",
                    after: "معيار العناصر الـ 5 (5 C's): معيار، واقع مثبت، سبب جذري عميق، أثر مالي مقاس، وتوصية مؤسسية مستدامة تحمي الجميع.",
                  },
                  {
                    axis: "٦. متابعة التصحيح (Remediation)",
                    before: "إغلاق الملاحظات هاتفياً أو بناءً على وعود شفوية غير مثبتة، فتتكرر نفس المخالفة وتتحول المراجعة إلى عبء.",
                    after: "سير عمل تحقق ميداني إلزامي للمراجع (Verify & Close) مع تقارير تصعيد ربع سنوية مباشرة للجنة المراجعة.",
                  },
                ].map((row, idx) => (
                  <tr key={idx} className="hover:bg-muted/20 transition-colors">
                    <td className="p-3.5 font-bold text-foreground bg-muted/10">{row.axis}</td>
                    <td className="p-3.5 text-muted-foreground leading-relaxed">
                      <span className="text-destructive font-bold block mb-0.5">✕ ثغرة تقليدية:</span>
                      {row.before}
                    </td>
                    <td className="p-3.5 text-foreground leading-relaxed bg-primary/5">
                      <span className="text-primary font-bold block mb-0.5">✓ القيمة المؤسسية:</span>
                      {row.after}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* ========================================================================= */}
      {/* 5. TARGET AUDIENCES & BENEFIT MATRIX */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-foreground flex items-center gap-2">
            <Users className="w-4 h-4 text-primary" />
            القيمة المقدمة لكافة أصحاب المصلحة (Target Stakeholders Value)
          </h3>
          <span className="text-xs text-muted-foreground font-mono">10 Key Personas</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {[
            {
              role: "مجالس الإدارة ولجان المراجعة",
              icon: "ShieldCheck",
              benefit: "تأكيد موضوعي مستقل خالٍ من المجاملات، تقارير ربع سنوية فورية، ومراقبة دقيقة لمعدل إغلاق الثغرات الحرجة.",
            },
            {
              role: "الرؤساء التنفيذيون للمراجعة (CAEs)",
              icon: "Award",
              benefit: "إدارة متكاملة لخطة المراجعة والموازنة، الامتثال لمعايير 2024، واستبدال الجهد اليدوي بأتمتة ذكية تضيف قيمة استراتيجية.",
            },
            {
              role: "المراجعون الداخليون وفرق العمل الميداني",
              icon: "FileText",
              benefit: "أوراق عمل إلكترونية منظمة، حاسبة عينات آلية، صياغة سهلة للملاحظات، وتوثيق قطعي للأدلة يحميهم مهنياً.",
            },
            {
              role: "مسؤولو إدارة المخاطر المؤسسية (ERM)",
              icon: "TrendingUp",
              benefit: "مصفوفات حرارية 5x5 متكاملة، مواءمة سجل المخاطر مع خطة المراجعة، وتتبع مستمر لمؤشرات الخطر الرئيسية (KRIs).",
            },
            {
              role: "مكاتب الاستشارات وشركات المراجعة",
              icon: "Briefcase",
              benefit: "منصة موحدة لإدارة مهام عملاء متعددين (Multi-Client Co-sourcing)، مع قوالب جاهزة تضمن جودة المخرجات الاستشارية.",
            },
            {
              role: "الشركات الصغيرة والمتوسطة (SMEs)",
              icon: "Building2",
              benefit: "بناء وظيفة مراجعة رشيقة وتناسبية بحجم المنشأة، توفر رقابة قوية على النقدية والمشتريات والرواتب بتكلفة اقتصادية.",
            },
          ].map((item, idx) => (
            <div key={idx} className="p-4 rounded-xl border border-border bg-card shadow-2xs space-y-2">
              <span className="text-xs font-bold text-primary block">{item.role}</span>
              <p className="text-xs text-muted-foreground leading-relaxed">{item.benefit}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
