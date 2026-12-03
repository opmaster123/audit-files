// src/components/internal-audit/ConsultingDiagnosticsHubModal.tsx
// مركز التشخيص الرقابي الموحد ومحاكي النطاق الاستشاري (دمج فحص الحصانة ومحاكاة النطاق)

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
  Activity,
  Calculator,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  CheckCircle2,
  CalendarCheck,
  RotateCcw,
  Building2,
  Users,
  Target,
  Clock,
  Briefcase,
  TrendingUp,
  ArrowLeft
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ConsultingDiagnosticsHubModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectRecommendedService?: (serviceTitle: string) => void;
  defaultTab?: "health" | "scope";
}

interface QuestionItem {
  id: number;
  text: string;
  category: string;
  weight: number;
  recommendedService: string;
}

const HEALTH_QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    text: "هل تمتلك منشأتكم لائحة تفويض صلاحيات مالية وإدارية (DOA) معتمدة ومحدثة؟",
    category: "الحوكمة والصلاحيات",
    weight: 20,
    recommendedService: "حوكمة مجلس الإدارة واللجان ومصفوفة تفويض الصلاحيات (DOA)"
  },
  {
    id: 2,
    text: "هل يوجد سجل مخاطر مؤسسي (Risk Register) ومصفوفة رقابة داخلية معتمدة؟",
    category: "إدارة المخاطر",
    weight: 20,
    recommendedService: "بناء وتحديث سجل المخاطر المؤسسية الشامل (ERM Risk Register)"
  },
  {
    id: 3,
    text: "هل تُجرى مراجعات دورية وفق المعايير الدولية الحديثة (IIA GIAS 2024)?",
    category: "المراجعة والتدقيق",
    weight: 20,
    recommendedService: "تأسيس وتطوير إدارة المراجعة الداخلية وفق معايير 2025"
  },
  {
    id: 4,
    text: "هل توجد سياسة معتمدة للإبلاغ عن المخالفات (Whistleblowing) وقناة آمنة ومحمية؟",
    category: "النزاهة ومكافحة الاحتيال",
    weight: 15,
    recommendedService: "تصميم سياسة الإبلاغ عن المخالفات وقنوات كشف الاحتيال"
  },
  {
    id: 5,
    text: "هل تمتلك المنشأة خطة معتمدة ومختبرة لاستمرارية الأعمال (BCP) والتعافي من الكوارث؟",
    category: "استمرارية الأعمال",
    weight: 15,
    recommendedService: "تطوير منظومة استمرارية الأعمال والتعافي التشغيلي (BCP)"
  },
  {
    id: 6,
    text: "هل تم توثيق وتحديث أدلة العمل والإجراءات القياسية (SOPs) لكافة الإدارات؟",
    category: "التنظيم والتشغيل",
    weight: 10,
    recommendedService: "تنظيم وهيكلة التشغيل الداخلي وإنهاء فوضى العمليات وهدر الخامات"
  }
];

export default function ConsultingDiagnosticsHubModal({
  isOpen,
  onClose,
  onSelectRecommendedService,
  defaultTab = "health"
}: ConsultingDiagnosticsHubModalProps) {
  const [activeTab, setActiveTab] = useState<"health" | "scope">(defaultTab);

  // Health Check State
  const [answers, setAnswers] = useState<Record<number, boolean | null>>({});
  const [isHealthSubmitted, setIsHealthSubmitted] = useState(false);

  // Scope Estimator State
  const [companySize, setCompanySize] = useState<"small" | "medium" | "large">("medium");
  const [sector, setSector] = useState<string>("family");
  const [primaryGoal, setPrimaryGoal] = useState<string>("governance_setup");

  // Health Check Calculation
  const healthScore = useMemo(() => {
    let score = 0;
    HEALTH_QUESTIONS.forEach((q) => {
      if (answers[q.id] === true) score += q.weight;
    });
    return score;
  }, [answers]);

  const unansweredCount = useMemo(() => {
    return HEALTH_QUESTIONS.filter((q) => answers[q.id] === undefined || answers[q.id] === null).length;
  }, [answers]);

  const healthDiagnosis = useMemo(() => {
    if (healthScore >= 80) {
      return {
        level: "حصانة مرتفعة ومتقدمة (Advanced Immunity)",
        color: "text-emerald-700 bg-emerald-50 border-emerald-300",
        summary: "المنشأة تمتلك ركائز حوكمة قوية، وتحتاج إلى التوكيد المستمر والجودة (QAIP) والتحول الرقمي.",
        recommendation: "توكيد الجودة الشامل لإدارة المراجعة الداخلية (QAIP External Assessment)"
      };
    } else if (healthScore >= 50) {
      return {
        level: "نضج متوسط مع فجوات حرجة (Moderate Immunity)",
        color: "text-amber-700 bg-amber-50 border-amber-300",
        summary: "توجد بعض السياسات الرقابية، ولكن تغيب مصفوفة الصلاحيات (DOA) وسجل المخاطر المحدث.",
        recommendation: "حوكمة مجلس الإدارة واللجان ومصفوفة تفويض الصلاحيات (DOA)"
      };
    } else {
      return {
        level: "فجوات رقابية عالية المخاطر (High Vulnerability)",
        color: "text-rose-700 bg-rose-50 border-rose-300",
        summary: "المنشأة عرضة لمخاطر تسرب الكاش وفوضى العمليات وغياب خطوط الدفاع الرقابية المستقلة.",
        recommendation: "تنظيم وهيكلة التشغيل الداخلي وإنهاء فوضى العمليات وهدر الخامات للمنشآت الصغيرة"
      };
    }
  }, [healthScore]);

  // Scope Calculation
  const scopeCalculation = useMemo(() => {
    let baseWeeks = 4;
    let teamSize = 2;
    let recommendedService = "تنظيم وهيكلة التشغيل الداخلي وإنهاء فوضى العمليات وهدر الخامات للمنشآت الصغيرة";

    if (companySize === "small") {
      baseWeeks = 3;
      teamSize = 2;
      recommendedService = "تنظيم وهيكلة التشغيل الداخلي وإنهاء فوضى العمليات وهدر الخامات للمنشآت الصغيرة";
    } else if (companySize === "medium") {
      baseWeeks = 5;
      teamSize = 3;
      recommendedService = "حوكمة مجلس الإدارة واللجان ومصفوفة تفويض الصلاحيات (DOA)";
    } else {
      baseWeeks = 8;
      teamSize = 4;
      recommendedService = "تأسيس وتطوير إدارة المراجعة الداخلية وفق معايير 2025";
    }

    if (primaryGoal === "risk") {
      recommendedService = "بناء وتحديث سجل المخاطر المؤسسية الشامل (ERM Risk Register)";
    } else if (primaryGoal === "fraud") {
      recommendedService = "تصميم سياسة الإبلاغ عن المخالفات وقنوات كشف الاحتيال";
    }

    return {
      durationWeeks: `${baseWeeks} إلى ${baseWeeks + 2} أسابيع`,
      teamComposition: `${teamSize} خبراء (شريك استشاري + مستشار رئيسي)`,
      deliverablesCount: companySize === "small" ? "4 وثائق معتمدة" : "6 وثائق تنفيذية",
      recommendedService
    };
  }, [companySize, primaryGoal]);

  const handleSelectService = (title: string) => {
    if (onSelectRecommendedService) {
      onSelectRecommendedService(title);
    }
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-4 sm:p-6 text-right bg-white rounded-3xl border shadow-2xl dir-rtl">
        <DialogHeader className="text-right space-y-1.5 border-b border-slate-100 pb-3">
          <div className="flex items-center justify-between">
            <Badge className="bg-emerald-500/10 text-emerald-800 border-emerald-300 font-bold text-xs px-2.5 py-0.5">
              أداة قيادية استشارية موحدة
            </Badge>
            <DialogTitle className="text-base sm:text-lg font-black text-slate-900 flex items-center gap-2">
              <Activity className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>مركز التشخيص ومحاكي النطاق الاستشاري</span>
            </DialogTitle>
          </div>
          <DialogDescription className="text-xs text-slate-600">
            حدد خيار الفحص والتشخيص الفوري لنضج منظومتك أو محاكاة النطاق والميزانية المناسبة
          </DialogDescription>
        </DialogHeader>

        {/* Unified Tabs Switcher */}
        <div className="flex items-center justify-center p-1 bg-slate-100 rounded-2xl gap-1 mt-2">
          <button
            type="button"
            onClick={() => setActiveTab("health")}
            className={cn(
              "flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer",
              activeTab === "health"
                ? "bg-white text-emerald-900 shadow-xs font-black"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>1. فحص الحصانة والنضج الرقابي</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("scope")}
            className={cn(
              "flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer",
              activeTab === "scope"
                ? "bg-white text-cyan-900 shadow-xs font-black"
                : "text-slate-600 hover:text-slate-900"
            )}
          >
            <Calculator className="w-4 h-4 text-cyan-600" />
            <span>2. محاكي النطاق والمدة المقدرة</span>
          </button>
        </div>

        {/* TAB 1: HEALTH CHECK */}
        {activeTab === "health" && (
          <div className="space-y-4 pt-2 animate-in fade-in duration-200">
            {!isHealthSubmitted ? (
              <>
                <div className="space-y-2.5">
                  {HEALTH_QUESTIONS.map((q, idx) => (
                    <div
                      key={q.id}
                      className="p-3 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2 text-right transition-colors hover:border-emerald-300"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <span className="text-[11px] font-bold text-slate-500 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                          {q.category}
                        </span>
                        <span className="text-xs font-bold text-slate-800 leading-snug">
                          {idx + 1}. {q.text}
                        </span>
                      </div>

                      <div className="flex items-center justify-end gap-2 pt-1 border-t border-slate-100">
                        <button
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: true }))}
                          className={cn(
                            "px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer border",
                            answers[q.id] === true
                              ? "bg-emerald-600 text-white border-emerald-600 shadow-2xs"
                              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                          )}
                        >
                          نعم، مطبق
                        </button>
                        <button
                          type="button"
                          onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: false }))}
                          className={cn(
                            "px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer border",
                            answers[q.id] === false
                              ? "bg-rose-600 text-white border-rose-600 shadow-2xs"
                              : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                          )}
                        >
                          غير مطبق / غير مؤكد
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs text-slate-500 font-medium">
                    {unansweredCount === 0 ? "اكتملت الإجابات" : `المتبقي: ${unansweredCount} أسئلة`}
                  </span>
                  <Button
                    type="button"
                    disabled={unansweredCount > 0}
                    onClick={() => setIsHealthSubmitted(true)}
                    className="bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs h-9 px-5 rounded-xl cursor-pointer"
                  >
                    عرض نتيجة التشخيص والتوصية
                  </Button>
                </div>
              </>
            ) : (
              <div className="space-y-4 pt-1">
                {/* Result Card */}
                <div className={cn("p-4 rounded-2xl border-2 text-center space-y-2", healthDiagnosis.color)}>
                  <span className="text-xs font-black uppercase tracking-wider block">نتيجة مؤشر الحصانة الرقابية</span>
                  <div className="text-3xl font-black font-mono">{healthScore} / 100</div>
                  <h4 className="text-sm font-black">{healthDiagnosis.level}</h4>
                  <p className="text-xs leading-relaxed max-w-lg mx-auto">{healthDiagnosis.summary}</p>
                </div>

                {/* Recommended Service */}
                <div className="p-3.5 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                  <span className="text-[11px] font-black text-slate-500 block">التفويض الاستشاري الموصى به لمعالجة الفجوات:</span>
                  <div className="p-3 rounded-xl bg-white border border-slate-200 font-black text-xs text-slate-800 flex items-center justify-between gap-2">
                    <span className="truncate">{healthDiagnosis.recommendation}</span>
                    <Button
                      type="button"
                      size="sm"
                      onClick={() => handleSelectService(healthDiagnosis.recommendation)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shrink-0 cursor-pointer"
                    >
                      <span>عرض الكارت</span>
                      <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-1">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      setAnswers({});
                      setIsHealthSubmitted(false);
                    }}
                    className="text-xs text-slate-500 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5 ml-1" />
                    إعادة الفحص
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setActiveTab("scope")}
                    className="text-xs font-bold rounded-xl cursor-pointer"
                  >
                    <span>الانتقال لمحاكي النطاق</span>
                    <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 2: SCOPE ESTIMATOR */}
        {activeTab === "scope" && (
          <div className="space-y-4 pt-2 animate-in fade-in duration-200">
            {/* Selectors */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Company Size */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">حجم المنشأة / الكيان:</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: "small", label: "ناشئة / صغيرة" },
                    { id: "medium", label: "متوسطة" },
                    { id: "large", label: "كبيرة / قابضة" }
                  ].map((sz) => (
                    <button
                      key={sz.id}
                      type="button"
                      onClick={() => setCompanySize(sz.id as any)}
                      className={cn(
                        "py-1.5 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                        companySize === sz.id
                          ? "bg-cyan-700 text-white border-cyan-700 shadow-2xs font-black"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {sz.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Primary Goal */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-slate-700 block">الهدف الاستشاري الأبرز:</label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { id: "governance_setup", label: "تأسيس وتشغيل" },
                    { id: "risk", label: "إدارة مخاطر" },
                    { id: "fraud", label: "كشف احتيال" }
                  ].map((g) => (
                    <button
                      key={g.id}
                      type="button"
                      onClick={() => setPrimaryGoal(g.id)}
                      className={cn(
                        "py-1.5 px-2 rounded-xl text-xs font-bold border transition-all cursor-pointer",
                        primaryGoal === g.id
                          ? "bg-cyan-700 text-white border-cyan-700 shadow-2xs font-black"
                          : "bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100"
                      )}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Scope Output Summary */}
            <div className="p-4 rounded-2xl bg-cyan-50/60 border border-cyan-200 space-y-3">
              <span className="text-xs font-black text-cyan-950 block">تقدير النطاق والجدول الزمني الموصى به:</span>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-center">
                <div className="p-2.5 rounded-xl bg-white border border-cyan-100 shadow-2xs">
                  <span className="text-[10px] text-slate-500 block">المدة المقدرة للتنفيذ</span>
                  <strong className="text-xs font-black text-cyan-900 block mt-0.5">{scopeCalculation.durationWeeks}</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-cyan-100 shadow-2xs">
                  <span className="text-[10px] text-slate-500 block">فريق العمل المقترح</span>
                  <strong className="text-xs font-black text-cyan-900 block mt-0.5">{scopeCalculation.teamComposition}</strong>
                </div>
                <div className="p-2.5 rounded-xl bg-white border border-cyan-100 shadow-2xs">
                  <span className="text-[10px] text-slate-500 block">المخرجات المعتمدة</span>
                  <strong className="text-xs font-black text-cyan-900 block mt-0.5">{scopeCalculation.deliverablesCount}</strong>
                </div>
              </div>

              {/* Recommendation */}
              <div className="pt-2 border-t border-cyan-200/60">
                <span className="text-[11px] font-bold text-slate-600 block mb-1">التفويض الأنسب لنطاق منشأتكم:</span>
                <div className="p-2.5 rounded-xl bg-white border border-cyan-200 flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-slate-800 truncate">{scopeCalculation.recommendedService}</span>
                  <Button
                    type="button"
                    size="sm"
                    onClick={() => handleSelectService(scopeCalculation.recommendedService)}
                    className="bg-cyan-700 hover:bg-cyan-800 text-white text-xs font-bold rounded-lg shrink-0 cursor-pointer"
                  >
                    <span>عرض التفويض</span>
                    <ArrowLeft className="w-3.5 h-3.5 mr-1" />
                  </Button>
                </div>
              </div>
            </div>

            <div className="text-center pt-1">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onClose}
                className="text-xs font-bold rounded-xl"
              >
                إغلاق المحاكي ومتابعة التصفح
              </Button>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}

