import React, { useState } from "react";
import {
  BookOpen,
  Scale,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Search,
  Filter,
  Layers,
  ArrowRight,
  ExternalLink,
  RefreshCw,
  Sliders,
  Check,
  Building2,
  FileText,
  AlertOctagon,
  Globe
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { GoverningFramework, FrameworkRequirementItem } from "./smart-audit-types";

interface SmartAuditFrameworksRegisterProps {
  frameworks: GoverningFramework[];
  requirements: FrameworkRequirementItem[];
  onToggleFramework: (frameworkId: string) => void;
}

export default function SmartAuditFrameworksRegister({
  frameworks,
  requirements,
  onToggleFramework,
}: SmartAuditFrameworksRegisterProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [jurisdictionFilter, setJurisdictionFilter] = useState<string>("ALL");
  const [statusFilter, setStatusFilter] = useState<string>("ALL");
  const [activeUpdateScenario, setActiveUpdateScenario] = useState<string>("iia-2024");
  const [isImpactModalOpen, setIsImpactModalOpen] = useState(false);
  const [isSynced, setIsSynced] = useState(false);

  // Filtered Frameworks
  const filteredFrameworks = frameworks.filter((fw) => {
    const matchesSearch =
      fw.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fw.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fw.issuer.toLowerCase().includes(searchQuery.toLowerCase()) ||
      fw.englishName.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesJurisdiction =
      jurisdictionFilter === "ALL" || fw.jurisdiction === jurisdictionFilter;

    const matchesStatus =
      statusFilter === "ALL" || fw.status === statusFilter;

    return matchesSearch && matchesJurisdiction && matchesStatus;
  });

  const activeFrameworksCount = frameworks.filter((f) => f.isActiveForEntity).length;

  const handleSimulateSync = () => {
    setIsSynced(true);
    setTimeout(() => {
      setIsSynced(false);
      setIsImpactModalOpen(false);
    }, 1500);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* ========================================================================= */}
      {/* 1. HEADER & VERIFIED STANDARDS MANDATE BANNER */}
      {/* ========================================================================= */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl border border-border bg-card">
        <div className="space-y-1.5 max-w-3xl">
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs font-bold text-primary border-primary/30 bg-primary/5 flex items-center gap-1.5 w-fit">
              <Scale className="w-3.5 h-3.5 text-primary" />
              سجل المرجعيات المهنية والتنظيمية الحاكمة (Professional Governing Frameworks)
            </Badge>
            <Badge variant="secondary" className="text-2xs font-mono">
              إصدارات موثقة وغير وهمية
            </Badge>
          </div>
          <h2 className="text-xl md:text-2xl font-black text-foreground">
            المرجعيات المهنية المعتمدة وإدارة أثر تحديث المعايير واللوائح
          </h2>
          <p className="text-xs text-muted-foreground leading-relaxed">
            تم بناء المنصة استناداً إلى المعايير العالمية السارية (IIA Global Standards 2024، أطر COSO، واللوائح المحلية مثل حوكمة CMA وضوابط NCA). تتيح المنصة تفعيل المرجعيات المنطبقة فقط بحسب الدولة، القطاع، وطبيعة المنشأة مع تحليل أثر التحديثات على القوالب وأوراق العمل.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start md:self-auto">
          <Button
            size="sm"
            onClick={() => setIsImpactModalOpen(true)}
            className="gap-2 text-xs font-bold bg-primary text-primary-foreground hover:bg-primary/90"
          >
            <RefreshCw className="w-4 h-4" />
            تحليل أثر تحديث معيار على المنظومة
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        
        <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>المرجعيات المفعلة للمؤسسة</span>
            <CheckCircle2 className="w-4 h-4 text-primary" />
          </div>
          <span className="text-2xl font-black text-foreground">{activeFrameworksCount} من {frameworks.length}</span>
          <p className="text-xs text-muted-foreground">
            مخصصة وفق قطاع عمل المنشأة وطبيعتها
          </p>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>المعايير الدولية (IIA & COSO)</span>
            <Globe className="w-4 h-4 text-info" />
          </div>
          <span className="text-2xl font-black text-foreground">4 أطر عالمية</span>
          <p className="text-xs text-muted-foreground">
            سارية المفعول ومحدثة لعام 2024/2025
          </p>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>الأنظمة واللوائح المحلية (KSA)</span>
            <Scale className="w-4 h-4 text-warning" />
          </div>
          <span className="text-2xl font-black text-foreground">4 لوائح تنظيمية</span>
          <p className="text-xs text-muted-foreground">
            لوائح CMA، وضوابط NCA، والبيانات الشخصية
          </p>
        </div>

        <div className="p-4 rounded-xl border border-border bg-card space-y-1.5">
          <div className="flex items-center justify-between text-xs font-bold text-muted-foreground">
            <span>متطلبات الامتثال التفصيلية</span>
            <FileText className="w-4 h-4 text-success" />
          </div>
          <span className="text-2xl font-black text-foreground">{requirements.length} متطلباً</span>
          <p className="text-xs text-muted-foreground">
            مربوطة مباشرة بالقوالب وقوائم الفحص
          </p>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 2. SEARCH & FILTER TOOLBAR */}
      {/* ========================================================================= */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 p-4 rounded-xl border border-border bg-card">
        
        {/* Search */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-muted-foreground absolute right-3 top-1/2 -translate-y-1/2" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="بحث باسم المرجع، الكود، الجهة المصدرة..."
            className="pr-9 text-xs h-9 bg-background"
          />
        </div>

        {/* Filters */}
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Select value={jurisdictionFilter} onValueChange={setJurisdictionFilter}>
            <SelectTrigger className="text-xs h-9 w-[150px] bg-background">
              <SelectValue placeholder="النطاق الجغرافي" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">كافة النطاقات</SelectItem>
              <SelectItem value="Global">معايير عالمية (Global)</SelectItem>
              <SelectItem value="Saudi Arabia">المملكة العربية السعودية</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="text-xs h-9 w-[150px] bg-background">
              <SelectValue placeholder="حالة السريان" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="ALL">كافة الحالات</SelectItem>
              <SelectItem value="Active">ساري المفعول (Active)</SelectItem>
              <SelectItem value="Upcoming Mandatory">إلزامي قادم</SelectItem>
            </SelectContent>
          </Select>
        </div>

      </div>

      {/* ========================================================================= */}
      {/* 3. GOVERNING FRAMEWORKS CARDS GRID */}
      {/* ========================================================================= */}
      <div className="space-y-4">
        {filteredFrameworks.map((fw) => {
          const isActive = fw.isActiveForEntity;

          return (
            <Card
              key={fw.id}
              className={`border transition-all overflow-hidden shadow-xs ${
                isActive
                  ? "border-border bg-card"
                  : "border-border/60 bg-muted/20 opacity-70"
              }`}
            >
              <CardHeader className="bg-muted/20 border-b border-border p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="font-mono text-xs font-bold bg-background">
                        {fw.code}
                      </Badge>
                      <Badge
                        variant={fw.status === "Active" ? "secondary" : "outline"}
                        className={`text-2xs font-semibold ${
                          fw.status === "Active" ? "text-success border-success/30" : ""
                        }`}
                      >
                        {fw.status === "Active" ? "ساري المفعول" : fw.status}
                      </Badge>
                      <span className="text-2xs text-muted-foreground font-mono">
                        تاريخ السريان: {fw.effectiveDate}
                      </span>
                    </div>

                    <CardTitle className="text-base md:text-lg font-bold text-foreground">
                      {fw.name}
                    </CardTitle>
                    <CardDescription className="text-xs font-mono text-muted-foreground">
                      {fw.englishName} • {fw.issuer}
                    </CardDescription>
                  </div>

                  <div className="flex items-center gap-2">
                    <Button
                      size="sm"
                      variant={isActive ? "default" : "outline"}
                      onClick={() => onToggleFramework(fw.id)}
                      className={`text-xs h-8 font-semibold gap-1.5 ${
                        isActive
                          ? "bg-primary text-primary-foreground"
                          : "border-border text-muted-foreground"
                      }`}
                    >
                      {isActive ? (
                        <>
                          <Check className="w-3.5 h-3.5" />
                          منطبق ومفعل للمنشأة
                        </>
                      ) : (
                        "غير مفعل (انقر للتطبيق)"
                      )}
                    </Button>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="p-5 space-y-4">
                
                {/* Summary */}
                <p className="text-xs md:text-sm text-foreground/90 leading-relaxed font-normal">
                  {fw.summary}
                </p>

                {/* Details Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                  
                  <div className="p-3 rounded-xl border border-border bg-muted/20 space-y-1">
                    <span className="text-2xs font-bold text-muted-foreground block">
                      الإصدار المعتمد والتحقق:
                    </span>
                    <strong className="text-foreground block">{fw.version}</strong>
                    <span className="text-2xs text-primary font-mono">آخر تحقق: {fw.lastVerifiedDate}</span>
                  </div>

                  <div className="p-3 rounded-xl border border-border bg-muted/20 space-y-1">
                    <span className="text-2xs font-bold text-muted-foreground block">
                      الوحدات المتأثرة في المنظومة:
                    </span>
                    <div className="flex flex-wrap gap-1 pt-0.5">
                      {fw.impactedModules.map((m, idx) => (
                        <Badge key={idx} variant="outline" className="text-2xs bg-background">
                          {m}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="p-3 rounded-xl border border-border bg-muted/20 space-y-1">
                    <span className="text-2xs font-bold text-muted-foreground block">
                      آلية المتابعة والتحديث المؤسسي:
                    </span>
                    <p className="text-2xs text-foreground/80 leading-relaxed">
                      {fw.updateMechanism}
                    </p>
                  </div>

                </div>

              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* ========================================================================= */}
      {/* 4. AUTHENTIC REQUIREMENTS MAPPING TABLE */}
      {/* ========================================================================= */}
      <Card className="border-border shadow-xs overflow-hidden">
        <CardHeader className="bg-muted/20 border-b border-border p-5">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-bold text-foreground flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-primary" />
              مصفوفة ربط المعايير بالقوالب التشغيلية وأوراق العمل (Requirements Traceability Matrix)
            </CardTitle>
            <span className="text-xs text-muted-foreground font-mono">
              Traceable Audit Evidence
            </span>
          </div>
          <CardDescription className="text-xs text-muted-foreground mt-0.5">
            ربط صريح لكل بند ومعيار رسمي مع القالب التشغيلي وورقة العمل الميدانية المقابلة في المنظومة
          </CardDescription>
        </CardHeader>

        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-right text-xs">
              <thead className="bg-muted/30 border-b border-border text-muted-foreground font-bold">
                <tr>
                  <th className="p-3.5">رمز وبند المعيار الموثق</th>
                  <th className="p-3.5">عنوان ومحتوى المتطلب النظامي</th>
                  <th className="p-3.5">القالب التشغيلي المتأثر</th>
                  <th className="p-3.5">ورقة العمل / قائمة التحقق</th>
                  <th className="p-3.5 text-center">حالة الامتثال</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {requirements.map((req) => (
                  <tr key={req.id} className="hover:bg-muted/20 transition-colors">
                    
                    {/* Code */}
                    <td className="p-3.5">
                      <Badge variant="outline" className="font-mono text-xs font-bold bg-background text-primary">
                        {req.requirementCode}
                      </Badge>
                    </td>

                    {/* Title & Description */}
                    <td className="p-3.5 max-w-sm">
                      <div className="space-y-0.5">
                        <strong className="text-foreground block">{req.title}</strong>
                        <p className="text-2xs text-muted-foreground leading-relaxed">
                          {req.description}
                        </p>
                      </div>
                    </td>

                    {/* Impacted Template */}
                    <td className="p-3.5 font-medium text-foreground">
                      {req.impactedTemplate}
                    </td>

                    {/* Linked Working Paper */}
                    <td className="p-3.5 font-mono text-2xs text-muted-foreground">
                      {req.linkedWorkingPaperOrChecklist}
                    </td>

                    {/* Compliance Status */}
                    <td className="p-3.5 text-center">
                      <Badge
                        variant="outline"
                        className={`text-2xs font-bold ${
                          req.complianceStatus === "Compliant"
                            ? "border-success/30 bg-success/10 text-success"
                            : "border-warning text-warning bg-warning/10"
                        }`}
                      >
                        {req.complianceStatus === "Compliant" ? "مستوفى وموثق" : "مطلوب إجراء تصحيحي"}
                      </Badge>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* ========================================================================= */}
      {/* 5. MODAL: STANDARD UPDATE & IMPACT ANALYSIS SIMULATOR */}
      {/* ========================================================================= */}
      <Dialog open={isImpactModalOpen} onOpenChange={setIsImpactModalOpen}>
        <DialogContent className="max-w-2xl dir-rtl text-right">
          <DialogHeader className="border-b border-border pb-3 text-right">
            <div className="flex items-center justify-between">
              <Badge variant="outline" className="text-xs font-bold text-primary border-primary/30 bg-primary/5">
                محلل أثر التحديثات المعيارية
              </Badge>
              <Scale className="w-4 h-4 text-primary" />
            </div>
            <DialogTitle className="text-lg font-bold text-foreground mt-2">
              تحليل أثر تحديث المرجعيات على الإجراءات والقوالب
            </DialogTitle>
            <DialogDescription className="text-xs text-muted-foreground">
              عند تحديث أي معيار مهني أو متطلب تنظيمي، يقوم النظام بحصر دقيق للقوالب والوثائق الواجب تعديلها
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4 text-xs">
            
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-foreground block">
                اختر سيناريو التحديث المعياري:
              </label>
              <Select value={activeUpdateScenario} onValueChange={setActiveUpdateScenario}>
                <SelectTrigger className="text-xs h-9 bg-background">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="iia-2024">
                    الانتقال للمعايير العالمية الجديدة للمراجعة الداخلية (IIA 2024 - سارية يناير 2025)
                  </SelectItem>
                  <SelectItem value="cma-2023">
                    تحديث لائحة حوكمة الشركات السعودية (هيئة السوق المالية CMA 2023)
                  </SelectItem>
                  <SelectItem value="pdpl-2024">
                    الإنفاذ الكامل لنظام حماية البيانات الشخصية ولائحته التنفيذية (سدايا 2024)
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Scenario Breakdown */}
            {activeUpdateScenario === "iia-2024" && (
              <div className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-3">
                <div className="flex items-center gap-2 text-primary font-bold">
                  الأثر التفصيلي لتحديث IIA 2024 Global Internal Audit Standards:
                </div>
                <div className="space-y-2 text-foreground/90">
                  <div className="p-2.5 rounded-lg bg-background border border-border">
                    <strong className="text-primary block">١. ميثاق المراجعة (Charter):</strong>
                    إلزام تضمين شروط الحوكمة الأساسية (Essential Conditions) في المجال الثالث، وتأكيد حق الوصول غير المقيد.
                  </div>
                  <div className="p-2.5 rounded-lg bg-background border border-border">
                    <strong className="text-primary block">٢. استوديو أوراق العمل وصياغة الملاحظات:</strong>
                    تطبيق صياغة العناصر الخمسة (5 C's) إلزامياً بموجب المعيار 14.1 وتوثيق الأسباب الجذرية.
                  </div>
                  <div className="p-2.5 rounded-lg bg-background border border-border">
                    <strong className="text-primary block">٣. برنامج توكيد الجودة (QAIP):</strong>
                    تحديث استمارة التقييم الذاتي السنوية لتغطي 52 معياراً حديثاً بدلاً من معايير 2017 الملغاة.
                  </div>
                </div>
              </div>
            )}

            {activeUpdateScenario === "cma-2023" && (
              <div className="p-4 rounded-xl border border-warning/20 bg-warning/5 space-y-3">
                <div className="flex items-center gap-2 text-warning font-bold">
                  <AlertTriangle className="w-4 h-4" />
                  الأثر التفصيلي لتحديث لائحة حوكمة الشركات CMA:
                </div>
                <div className="space-y-2 text-foreground/90">
                  <div className="p-2.5 rounded-lg bg-background border border-border">
                    <strong className="text-warning block">١. حزمة تقارير لجنة المراجعة:</strong>
                    إدراج بند مستقل للتقييم السنوي لفاعلية نظم الرقابة الداخلية ورفعه للمجلس والجمعية العامة.
                  </div>
                  <div className="p-2.5 rounded-lg bg-background border border-border">
                    <strong className="text-warning block">٢. دورية اجتماعات اللجنة:</strong>
                    برمجة إشعار آلي بحد أدنى 4 اجتماعات سنوياً كل ربع سنة بموجب المادة 56.
                  </div>
                </div>
              </div>
            )}

            {activeUpdateScenario === "pdpl-2024" && (
              <div className="p-4 rounded-xl border border-info/20 bg-info/5 space-y-3">
                <div className="flex items-center gap-2 text-info font-bold">
                  <ShieldCheck className="w-4 h-4" />
                  الأثر التفصيلي لتنفيذ نظام حماية البيانات الشخصية PDPL:
                </div>
                <div className="space-y-2 text-foreground/90">
                  <div className="p-2.5 rounded-lg bg-background border border-border">
                    <strong className="text-info block">١. خزينة الأدلة وسلسلة الحيازة:</strong>
                    تشفير كافة المرفقات المحتوية على بيانات شخصية والتدمير الآمن بعد انتهاء مدة الاحتفاظ النظامية.
                  </div>
                  <div className="p-2.5 rounded-lg bg-background border border-border">
                    <strong className="text-info block">٢. أوراق العمل الميدانية:</strong>
                    إضافة اختبار التحقق من وجود سياسة خصوصية معتمدة وآلية إشعار الحوادث خلال 72 ساعة.
                  </div>
                </div>
              </div>
            )}

          </div>

          <DialogFooter className="border-t border-border pt-3 flex items-center justify-between sm:justify-between">
            <span className="text-2xs text-muted-foreground">التحديث ينعكس آلياً على القوالب وقوائم الفحص</span>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" onClick={() => setIsImpactModalOpen(false)}>
                إغلاق
              </Button>
              <Button
                size="sm"
                onClick={handleSimulateSync}
                disabled={isSynced}
                className="gap-1.5 bg-primary text-primary-foreground font-bold"
              >
                {isSynced ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    تمت مزامنة القوالب بنجاح
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-3.5 h-3.5" />
                    مزامنة وتطبيق الأثر على القوالب
                  </>
                )}
              </Button>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

    </div>
  );
}
