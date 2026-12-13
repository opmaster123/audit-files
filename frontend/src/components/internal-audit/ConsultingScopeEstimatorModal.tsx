// src/components/internal-audit/ConsultingScopeEstimatorModal.tsx
// Interactive Scope & Investment Estimator (محاكي نطاق وميزانية الاستشارة التفاعلي)

import React, { useState, useMemo } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Calculator,
  Building2,
  Users,
  Target,
  Clock,
  Briefcase,
  CheckCircle2,
  CalendarCheck,
  MessageCircle,
  TrendingUp,
  ShieldCheck
} from "lucide-react";
import { recordEstimatorInteraction } from "@/lib/clientJourneyTracker";

interface ConsultingScopeEstimatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRecommendedService?: (serviceTitle: string) => void;
}

export default function ConsultingScopeEstimatorModal({
  isOpen,
  onClose,
  onSelectRecommendedService
}: ConsultingScopeEstimatorModalProps) {
  // Inputs
  const [companySize, setCompanySize] = useState<"small" | "medium" | "large">("medium");
  const [employeeRange, setEmployeeRange] = useState<"1_50" | "51_250" | "251_plus">("51_250");
  const [sector, setSector] = useState<string>("family");
  const [primaryGoal, setPrimaryGoal] = useState<string>("governance_setup");

  // Dynamic Calculation
  const calculation = useMemo(() => {
    let baseHours = 60;
    let baseWeeks = 4;
    let teamSize = 2;
    let recommendedPackage = "باقة التأسيس والانطلاق الرقابي الشامل (B1)";
    let recommendedService = "تأسيس وتطوير المراجعة الداخلية والتنفيذ المشترك وضمان الجودة (Setup, Co-Sourcing & QAIP)";

    // Adjust by company size
    if (companySize === "small") {
      baseHours = 40;
      baseWeeks = 3;
      teamSize = 1;
    } else if (companySize === "medium") {
      baseHours = 75;
      baseWeeks = 5;
      teamSize = 2;
    } else if (companySize === "large") {
      baseHours = 130;
      baseWeeks = 8;
      teamSize = 3;
    }

    // Adjust by employees
    if (employeeRange === "251_plus") {
      baseHours += 30;
      baseWeeks += 2;
    }

    // Adjust by goal
    if (primaryGoal === "family_charter") {
      recommendedPackage = "باقة حوكمة الشركات العائلية والمجموعات القابضة (B2)";
      recommendedService = "حوكمة الشركات العائلية والمجموعات القابضة وميثاق العائلة";
    } else if (primaryGoal === "anti_fraud") {
      recommendedPackage = "باقة الدرع الرقابي ومكافحة الاحتيال والجرائم المالية (B3)";
      recommendedService = "مكافحة الاحتيال والفساد وقنوات الإبلاغ السري والتحقيقات الجنائية";
    } else if (primaryGoal === "npo") {
      recommendedPackage = "باقة امتياز حوكمة القطاع غير الربحي والأوقاف (B4)";
      recommendedService = "حوكمة الأوقاف والمنظمات غير الربحية ومعايير السلامة المالية (طمأنينة)";
    } else if (primaryGoal === "board_retainer") {
      recommendedPackage = "باقة المستشار السنوي للجان المراجعة ومجالس الإدارة (B5)";
      recommendedService = "حوكمة مجلس الإدارة واللجان ومصفوفة تفويض الصلاحيات (DOA)";
    }

    return {
      estimatedHours: baseHours,
      estimatedWeeks: baseWeeks,
      teamSize,
      recommendedPackage,
      recommendedService,
      savingsVsFullTime: "توفير 60% مقارنة بتوظيف فريق مراجعة داخلية دائم"
    };
  }, [companySize, employeeRange, sector, primaryGoal]);

  const recordScopeSnapshot = (
    nextSize: "small" | "medium" | "large",
    nextEmp: "1_50" | "51_250" | "251_plus",
    nextGoal: string
  ) => {
    let baseHours = nextSize === "small" ? 40 : nextSize === "large" ? 130 : 75;
    let baseWeeks = nextSize === "small" ? 3 : nextSize === "large" ? 8 : 5;
    if (nextEmp === "251_plus") {
      baseHours += 30;
      baseWeeks += 2;
    }
    let recPkg = "باقة التأسيس والانطلاق الرقابي الشامل (B1)";
    let recSrv = "تأسيس وتطوير المراجعة الداخلية والتنفيذ المشترك وضمان الجودة";
    if (nextGoal === "family_charter") {
      recPkg = "باقة حوكمة الشركات العائلية والمجموعات القابضة (B2)";
      recSrv = "حوكمة الشركات العائلية والمجموعات القابضة وميثاق العائلة";
    } else if (nextGoal === "anti_fraud") {
      recPkg = "باقة الدرع الرقابي ومكافحة الاحتيال والجرائم المالية (B3)";
      recSrv = "مكافحة الاحتيال والفساد وقنوات الإبلاغ السري والتحقيقات الجنائية";
    } else if (nextGoal === "npo") {
      recPkg = "باقة امتياز حوكمة القطاع غير الربحي والأوقاف (B4)";
      recSrv = "حوكمة الأوقاف والمنظمات غير الربحية ومعايير السلامة المالية";
    } else if (nextGoal === "board_retainer") {
      recPkg = "باقة المستشار السنوي للجان المراجعة ومجالس الإدارة (B5)";
      recSrv = "حوكمة مجلس الإدارة واللجان ومصفوفة تفويض الصلاحيات";
    }
    const sizeLabels = { small: "صغيرة", medium: "متوسطة", large: "كبرى / قابضة" };
    recordEstimatorInteraction({
      tool: "scope_estimator",
      serviceTitle: recSrv,
      tierLabel: recPkg,
      companySize: sizeLabels[nextSize],
      estimatedRange: `${baseHours} ساعة / ${baseWeeks} أسابيع`
    });
  };

  const handleBookEstimate = () => {
    recordScopeSnapshot(companySize, employeeRange, primaryGoal);
    onClose();
    if (onSelectRecommendedService) {
      onSelectRecommendedService(calculation.recommendedService);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-3xl max-h-[92vh] overflow-y-auto p-0 rounded-3xl border border-border/80 bg-card shadow-2xl font-sans text-right"
        dir="rtl"
      >
        {/* Header */}
        <DialogHeader className="p-5 sm:p-6 pb-4 border-b border-border/70 bg-gradient-to-r from-card via-card to-amber-500/10 text-right space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/15 border border-amber-400/30 text-amber-500 flex items-center justify-center shadow-2xs shrink-0">
              <Calculator className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <DialogTitle className="text-lg sm:text-xl font-black text-foreground">
                محاكي نطاق وميزانية الاستشارة التفاعلي
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                أداة قياسية لتقدير حجم العمل، الساعات الاستشارية، والمدة الزمنية وفق معطيات منشأتك
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="p-5 sm:p-7 space-y-6">
          {/* Interactive Inputs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Input 1: Company Revenue Scale */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-foreground block flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-primary" />
                <span>1. حجم المنشأة ونطاق الأعمال:</span>
              </label>
              <select
                value={companySize}
                onChange={(e) => {
                  const val = e.target.value as "small" | "medium" | "large";
                  setCompanySize(val);
                  recordScopeSnapshot(val, employeeRange, primaryGoal);
                }}
                className="w-full text-xs font-bold p-2.5 rounded-xl border border-border bg-card text-foreground focus:ring-2 focus:ring-primary/40 cursor-pointer"
              >
                <option value="small">منشأة ناشئة / صغيرة (إيرادات أقل من 10 مليون ريال)</option>
                <option value="medium">منشأة متوسطة (إيرادات 10 إلى 100 مليون ريال)</option>
                <option value="large">منشأة كبرى / قابضة / مدرجة (أكثر من 100 مليون ريال)</option>
              </select>
            </div>

            {/* Input 2: Employee Count */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-foreground block flex items-center gap-1.5">
                <Users className="w-3.5 h-3.5 text-primary" />
                <span>2. عدد الكوادر البشرية والفروع:</span>
              </label>
              <select
                value={employeeRange}
                onChange={(e) => {
                  const val = e.target.value as "1_50" | "51_250" | "251_plus";
                  setEmployeeRange(val);
                  recordScopeSnapshot(companySize, val, primaryGoal);
                }}
                className="w-full text-xs font-bold p-2.5 rounded-xl border border-border bg-card text-foreground focus:ring-2 focus:ring-primary/40 cursor-pointer"
              >
                <option value="1_50">1 إلى 50 موظف (مقر واحد أو فرعان)</option>
                <option value="51_250">51 إلى 250 موظف (فروع متعددة)</option>
                <option value="251_plus">أكثر من 250 موظف (منظومة تشغيلية ومستودعات)</option>
              </select>
            </div>

            {/* Input 3: Sector */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-foreground block flex items-center gap-1.5">
                <Briefcase className="w-3.5 h-3.5 text-primary" />
                <span>3. قطاع النشاط:</span>
              </label>
              <select
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="w-full text-xs font-bold p-2.5 rounded-xl border border-border bg-card text-foreground focus:ring-2 focus:ring-primary/40 cursor-pointer"
              >
                <option value="family">الشركات الخاصة والمجموعات العائلية</option>
                <option value="listed">الشركات المساهمة أو المؤهلة للإدراج</option>
                <option value="retail_fnb">التجزئة، المطاعم، والأغذية والمستودعات</option>
                <option value="contracting">المقاولات، التطوير العقاري، وإدارة المرافق</option>
                <option value="npo">القطاع غير الربحي، الجمعيات الأهلية، والأوقاف</option>
              </select>
            </div>

            {/* Input 4: Primary Advisory Need */}
            <div className="space-y-1.5">
              <label className="text-xs font-black text-foreground block flex items-center gap-1.5">
                <Target className="w-3.5 h-3.5 text-primary" />
                <span>4. الأولوية الرقابية العاجلة:</span>
              </label>
              <select
                value={primaryGoal}
                onChange={(e) => {
                  const val = e.target.value;
                  setPrimaryGoal(val);
                  recordScopeSnapshot(companySize, employeeRange, val);
                }}
                className="w-full text-xs font-bold p-2.5 rounded-xl border border-border bg-card text-foreground focus:ring-2 focus:ring-primary/40 cursor-pointer"
              >
                <option value="governance_setup">تأسيس المراجعة الداخلية واللوائح وتوكيد الجودة</option>
                <option value="family_charter">حوكمة العائلة وميثاق الشركات والمنازعات</option>
                <option value="anti_fraud">فحص المشتريات ومكافحة الاحتيال المالي والهدر</option>
                <option value="npo">امتثال معيار طمأنينة ولوائح المركز الوطني NCNP</option>
                <option value="board_retainer">استبقاء سنوي ودعم أمانة سر مجلس الإدارة</option>
              </select>
            </div>
          </div>

          {/* Dynamic Result Matrix */}
          <div className="p-5 rounded-2xl bg-gradient-to-br from-primary/10 via-amber-500/5 to-emerald-500/10 border-2 border-primary/30 space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap border-b border-primary/20 pb-3">
              <div className="flex items-center gap-2">
                <span className="text-sm font-black text-foreground">
                  التقدير الفني الموصى به لمنشأتك (Engagement Scope Estimate):
                </span>
              </div>
              <Badge className="bg-primary text-primary-foreground text-xs font-black px-2.5 py-0.5">
                حساب فوري تقديري
              </Badge>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-3 bg-card rounded-xl border border-border/80 shadow-2xs space-y-0.5">
                <span className="text-[11px] text-muted-foreground font-bold block">الساعات الاستشارية:</span>
                <span className="text-lg font-black text-primary block">~{calculation.estimatedHours} ساعة</span>
              </div>
              <div className="p-3 bg-card rounded-xl border border-border/80 shadow-2xs space-y-0.5">
                <span className="text-[11px] text-muted-foreground font-bold block">المدة المقدرة:</span>
                <span className="text-lg font-black text-amber-500 block">~{calculation.estimatedWeeks} أسابيع</span>
              </div>
              <div className="p-3 bg-card rounded-xl border border-border/80 shadow-2xs space-y-0.5">
                <span className="text-[11px] text-muted-foreground font-bold block">فريق الاستشارة:</span>
                <span className="text-lg font-black text-emerald-500 block">{calculation.teamSize} خبراء معتمدين</span>
              </div>
              <div className="p-3 bg-card rounded-xl border border-border/80 shadow-2xs space-y-0.5">
                <span className="text-[11px] text-muted-foreground font-bold block">نموذج التعاقد:</span>
                <span className="text-xs font-black text-foreground block mt-1">مشروع محدد / عقد استبقاء</span>
              </div>
            </div>

            <div className="p-3.5 bg-card/90 rounded-xl border border-primary/20 space-y-1 text-xs">
              <span className="font-black text-primary ml-1.5">الحزمة المقترحة:</span>
              <span className="font-bold text-foreground">{calculation.recommendedPackage}</span>
              <div className="text-[11px] text-emerald-600 font-bold pt-1 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>{calculation.savingsVsFullTime}</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border/70">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>مشمول باتفاقية عدم الإفصاح (NDA) وسرية البيانات</span>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onClose}
                className="text-xs font-bold h-10 px-3 rounded-xl cursor-pointer"
              >
                إغلاق
              </Button>

              <Button
                type="button"
                onClick={handleBookEstimate}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs sm:text-sm font-black gap-2 h-10 px-5 rounded-xl cursor-pointer shadow-xs"
              >
                <CalendarCheck className="w-4 h-4" />
                <span>حجز موعد استشارة بهذا النطاق</span>
              </Button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

