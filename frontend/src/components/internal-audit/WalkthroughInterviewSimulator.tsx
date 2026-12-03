import React, { useState } from "react";
import {
  MessageSquare,
  User,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  HelpCircle,
  RotateCcw,
  ArrowRight,
  Copy,
  FileText
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

export interface WalkthroughInterviewSimulatorProps {
  onSendFindingToFormatter?: (finding: {
    condition: string;
    criteria: string;
    cause: string;
    consequence: string;
    action: string;
  }) => void;
}

interface WalkthroughScenario {
  id: string;
  department: string;
  auditeeRole: string;
  processName: string;
  initialContext: string;
  questions: {
    qText: string;
    auditeeAnswer: string;
    redFlagIdentified: string;
    verificationProcedure: string;
    riskSeverity: "حرج" | "عالي" | "متوسط";
  }[];
}

import { STAGE_CASE_SIMULATION_PRESETS } from "@/data/caseStudySimData";

const BASE_SCENARIOS: WalkthroughScenario[] = [
  // Imported directly from Stage Case Studies
  {
    id: "case-stage-8-interview",
    department: "المرحلة 8: المشتريات والحسابات الدائنة (P2P)",
    auditeeRole: "محاسب المدفوعات الأول (المشتبه به في قضية الـ 12.4 مليون)",
    processName: "دورة تسجيل الموردين وسداد فواتير الاستشارات الفنية",
    initialContext: "يجري المراجع الداخلي فحصاً تتبعياً لمسار فاتورة بقيمة 345,000 ريال صادرة لمؤسسة الأفق الذكي وسُددت خلال 48 ساعة من تاريخ تسجيل المورد.",
    questions: STAGE_CASE_SIMULATION_PRESETS["case-stage-8"].walkthroughScenario.questions
  },
  {
    id: "case-stage-9-interview",
    department: "المرحلة 9: الخزينة والاستثمار المالي",
    auditeeRole: "مدير إدارة الاستثمار ومحافظ السيولة (المخالف لصلاحيات DOA)",
    processName: "دورة التعاقد على خيارات التحوط والمشتقات المالية وإخفاء خسائر 8.6 مليون",
    initialContext: "يجلس المراجع الداخلي لمناقشة عقد مشتقات بقيمة 25 مليون ريال مع بنك أجنبي أظهر خسارة غير محققة بـ 8.6 مليون ريال دون إثباتها بدفاتر المحاسبة.",
    questions: STAGE_CASE_SIMULATION_PRESETS["case-stage-9"].walkthroughScenario.questions
  },
  {
    id: "case-stage-5-interview",
    department: "المرحلة 5: المخازن وإدارة المواد",
    auditeeRole: "أمين المستودع الرئيسي (المتواطئ في عجز الـ 850 ألف)",
    processName: "دورة تسوية عجز الجرد السنوي وشطب كابلات النحاس التالفة",
    initialContext: "يجري المراجع الداخلي مطابقة ميدانية في ساحة المستودع لبند كابلات النحاس بعد اكتشاف اختفاء 40 بكرة كابلات بقيمة 850,000 ريال.",
    questions: STAGE_CASE_SIMULATION_PRESETS["case-stage-5"].walkthroughScenario.questions
  },
  {
    id: "procurement_split",
    department: "إدارة المشتريات والتعاقدات (تشغيلي)",
    auditeeRole: "مدير إدارة المشتريات التنفيذي",
    processName: "دورة إصدار أوامر الشراء واعتماد العروض المباشرة",
    initialContext: "يجلس المراجع الداخلي مع مدير المشتريات لفحص وتتبع معاملة شراء توريد قطع غيار بقيمة 280,000 ريال صدرت عبر 3 أوامر شراء منفصلة في نفس الأسبوع.",
    questions: [
      {
        qText: "لاحظنا صدور 3 أوامر شراء متتالية لنفس المورد خلال 48 ساعة بمبالغ (95,000 و 92,000 و 93,000 ريال)؛ لماذا لم تصدر بأمر شراء موحد وتُعرض على لجنة المناقصات؟",
        auditeeAnswer: "القطع كانت مطلوبة بصورة عاجلة من مستودعات مختلفة لتفادي توقف خط الإنتاج، ولأن صلاحيتي تسمح باعتماد حتى 100 ألف ريال لكل أمر، قمت باعتمادها فردياً كإجراء تشغيلي سريع لصالح العمل دون الحاجة لانتظار انعقاد اللجنة الأسبوعي.",
        redFlagIdentified: "تجزئة متعمدة لأوامر الشراء (Order Splitting) للالتفاف على سقف الصلاحيات والتهرب من الرقابة التنافسية للجنة المناقصات.",
        verificationProcedure: "سحب سجل كافة أوامر الشراء الصادرة لنفس المورد خلال 90 يوماً ومطابقة تواريخ طلبات الاحتياج الأصلية (PRs) لإثبات وحدة الاحتياج.",
        riskSeverity: "حرج"
      },
      {
        qText: "كيف تتحقق إدارة المشتريات من استقلالية عروض الأسعار الثلاثة الواردة في ملف الترسية المباشرة؟",
        auditeeAnswer: "نطلب من المورد إرسال العروض بالبريد الإلكتروني، وإذا كان السعر ضمن النطاق المقبول والمورد مسجلاً لدينا نعتمد العرض الأقل سعراً، ولا ندقق في السجلات التجارية للمنافسين لأن ذلك اختصاص الشؤون القانونية.",
        redFlagIdentified: "غياب الفحص النافي للجهالة (Due Diligence) وضعف الرقابة ضد التواطؤ وتقديم العروض الصورية (Bid Rigging).",
        verificationProcedure: "فحص السجلات التجارية وعناوين البريد وأرقام الآيبان للشركات الثلاث المتقدمة للتحقق من عدم تطابق الملاك المستفيدين (Beneficial Ownership).",
        riskSeverity: "عالي"
      }
    ]
  },
  {
    id: "sales_credit_override",
    department: "إدارة المبيعات والائتمان (تشغيلي)",
    auditeeRole: "مدير المبيعات الإقليمي",
    processName: "دورة تجاوز السقوف الائتمانية وفسح شحن البضائع",
    initialContext: "يجري المراجع المقابلة الاستكشافية لفحص تجاوز سقف ائتماني لأحد كبار الموزعين بمبلغ 1.8 مليون ريال دون إيقاف آلي بنظام ERP.",
    questions: [
      {
        qText: "النظام أظهر شحن بضائع لعميل متعثر تجاوز سقفه بـ 1.8 مليون ريال؛ ما هي الآلية التي تم بها تجاوز القفل التلقائي للنظام؟",
        auditeeAnswer: "لدينا صلاحية تجاوز يدوي طارئة (Manual Override) في نظام ERP نستخدمها مع العملاء الاستراتيجيين ذوي العلاقات التاريخية لضمان عدم انتقالهم للمنافسين، ونقوم بالتسوية مع المالية لاحقاً عند تحصيل الشيكات.",
        redFlagIdentified: "تعطيل صلاحية الرقابة الآلية في النظام (Bypassing System Controls) وإساءة استخدام التجاوز اليدوي دون موافقة لجنة الائتمان والمدير المالي.",
        verificationProcedure: "استخراج تقرير حركات التجاوز اليدوي (Override Audit Trail) من نظام ERP وحصر كافة المعاملات المتجاوزة التي تمت دون اعتماد المدير المالي.",
        riskSeverity: "حرج"
      },
      {
        qText: "من المسؤول عن متابعة تحصيل الشيكات الآجلة المرتجعة للعملاء؟",
        auditeeAnswer: "مناديب المبيعات هم من يستلمون الشيكات ويتابعون مع العملاء ودياً، وفي حال وجود شيك مرتجع نحاول استبداله نقداً لحفظ العلاقة التجارية قبل إشعار المالية.",
        redFlagIdentified: "ضعف فصل المهام؛ قيام مندوب المبيعات بالتحصيل واستلام النقدية يفتح باب اختلاس التدفقات وتدوير الأموال (Lapping Scheme).",
        verificationProcedure: "فحص حركة التحصيلات البنكية للعملاء ومطابقة تواريخ استلام الشيكات مع تواريخ إيداعها الفعلية في حسابات الشركة.",
        riskSeverity: "عالي"
      }
    ]
  }
];

const SCENARIOS = BASE_SCENARIOS;

export default function WalkthroughInterviewSimulator({
  onSendFindingToFormatter
}: WalkthroughInterviewSimulatorProps = {}) {
  const [activeScenarioId, setActiveScenarioId] = useState<string>("procurement_split");
  const [currentQIndex, setCurrentQIndex] = useState<number>(0);
  const [showAnalysis, setShowAnalysis] = useState<boolean>(false);
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  const scenario = SCENARIOS.find(s => s.id === activeScenarioId) || SCENARIOS[0];
  const question = scenario.questions[currentQIndex];

  const handleRevealAnalysis = () => {
    setShowAnalysis(true);
    setCompletedSteps(prev => ({ ...prev, [`${scenario.id}_${currentQIndex}`]: true }));
    toast.success("تم كشف وتحليل المؤشر الأحمر وإجراء الفحص الرقابي المقابل!");
  };

  const handleNextQuestion = () => {
    setShowAnalysis(false);
    if (currentQIndex < scenario.questions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
    } else {
      toast.info("تم استكمال كافة أسئلة هذه المقابلة الاستكشافية!");
    }
  };

  const handleReset = () => {
    setCurrentQIndex(0);
    setShowAnalysis(false);
  };

  const handleCopyMemo = () => {
    const text = `مذكرة توثيق المقابلة الاستكشافية (Walkthrough Memorandum)\n` +
      `- الإدارة: ${scenario.department}\n` +
      `- المسؤول المستجوب: ${scenario.auditeeRole}\n` +
      `- العملية: ${scenario.processName}\n` +
      `- السؤال: ${question.qText}\n` +
      `- إفادة المسؤول: ${question.auditeeAnswer}\n` +
      `- الثغرة والمؤشر الأحمر: ${question.redFlagIdentified}\n` +
      `- إجراء التحقق الميداني: ${question.verificationProcedure}\n` +
      `- مستوى الخطورة: ${question.riskSeverity}`;
    navigator.clipboard.writeText(text);
    toast.success("تم نسخ مذكرة المقابلة الاستكشافية إلى الحافظة!");
  };

  return (
    <Card className="border-border bg-card shadow-xs">
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary text-xs font-bold gap-1">
                <MessageSquare className="w-3.5 h-3.5" />
                Walkthrough Simulator
              </Badge>
              <CardTitle className="text-base font-black text-foreground">
                محاكي المقابلة الاستكشافية الميدانية (Walkthrough & Inquiry Simulator)
              </CardTitle>
            </div>
            <CardDescription className="text-xs text-muted-foreground">
              محاكاة تفاعلية حية لجلسات المقابلة الاستكشافية مع مديري الإدارات لكشف الثغرات الرقابية والمؤشرات الحمراء وتحديد إجراءات الفحص المؤيدة
            </CardDescription>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              size="sm"
              variant="outline"
              onClick={handleCopyMemo}
              className="text-xs font-bold gap-1.5 rounded-xl border-border"
            >
              <Copy className="w-3.5 h-3.5 text-primary" />
              <span>نسخ مذكرة المقابلة</span>
            </Button>
            <Button
              size="sm"
              variant="ghost"
              onClick={handleReset}
              className="text-xs font-bold gap-1 rounded-xl text-muted-foreground hover:text-foreground"
            >
              <RotateCcw className="w-3 h-3" />
              <span>إعادة البدء</span>
            </Button>
          </div>
        </div>

        {/* Scenario Switcher Tabs */}
        <div className="pt-3 flex items-center gap-2 flex-wrap border-t border-border/60">
          <span className="text-xs font-bold text-muted-foreground">اختر سيناريو المقابلة:</span>
          {SCENARIOS.map((sc) => (
            <button
              key={sc.id}
              onClick={() => {
                setActiveScenarioId(sc.id);
                setCurrentQIndex(0);
                setShowAnalysis(false);
              }}
              className={cn(
                "px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer",
                activeScenarioId === sc.id
                  ? "bg-primary text-primary-foreground shadow-xs font-black"
                  : "bg-secondary/60 text-muted-foreground hover:bg-secondary hover:text-foreground border border-border"
              )}
            >
              {sc.department} ({sc.processName.split(" ")[1]})
            </button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="p-5 space-y-5">
        {/* Scenario Context Box */}
        <div className="p-3.5 rounded-xl bg-secondary/30 border border-border text-xs space-y-1">
          <div className="flex items-center justify-between text-muted-foreground text-[11px] font-medium border-b border-border/40 pb-1.5">
            <span>العملية: <strong className="text-foreground">{scenario.processName}</strong></span>
            <span>المسؤول المستجوب: <strong className="text-primary">{scenario.auditeeRole}</strong></span>
          </div>
          <p className="text-foreground leading-relaxed pt-1">
            <strong>سياق الفحص:</strong> {scenario.initialContext}
          </p>
        </div>

        {/* Dialogue Box: Auditor vs Auditee */}
        <div className="space-y-3">
          {/* 1. Auditor Question */}
          <div className="p-4 rounded-2xl bg-primary/5 border border-primary/20 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-primary flex items-center gap-1.5">
                <HelpCircle className="w-4 h-4" />
                سؤال المراجع الداخلي الاستكشافي (السؤال {currentQIndex + 1} من {scenario.questions.length}):
              </span>
              <Badge variant="outline" className="border-primary/30 text-[10px] font-mono">
                استفسار رقابي موجه
              </Badge>
            </div>
            <p className="text-sm font-bold text-foreground leading-relaxed">
              "{question.qText}"
            </p>
          </div>

          {/* 2. Auditee Response */}
          <div className="p-4 rounded-2xl bg-secondary/40 border border-border space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-black text-foreground flex items-center gap-1.5">
                <User className="w-4 h-4 text-muted-foreground" />
                إفادة ورد {scenario.auditeeRole}:
              </span>
              <Badge variant="secondary" className="text-[10px]">
                رد تشغيلي مسجل
              </Badge>
            </div>
            <p className="text-xs md:text-sm text-foreground/90 leading-relaxed italic bg-card p-3 rounded-xl border border-border/60">
              "{question.auditeeAnswer}"
            </p>
          </div>
        </div>

        {/* Action Button: Reveal Analysis */}
        {!showAnalysis ? (
          <div className="text-center pt-2">
            <Button
              onClick={handleRevealAnalysis}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-2 px-6 py-2.5 rounded-xl shadow-xs cursor-pointer"
            >
              <span>تحليل الإفادة واستخراج المؤشرات الحمراء وإجراء الفحص المؤيد</span>
            </Button>
          </div>
        ) : (
          /* 3. Auditor Forensic & Control Evaluation Box */
          <div className="p-4 rounded-2xl bg-card border-2 border-primary/30 shadow-xs space-y-3 animate-in fade-in duration-200">
            <div className="flex items-center justify-between border-b border-border pb-2.5">
              <span className="text-xs font-black text-foreground flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-success" />
                التقييم المهني للمراجع الداخلي (Auditor Walkthrough Finding):
              </span>
              <Badge
                variant="outline"
                className={cn(
                  "text-[11px] font-bold",
                  question.riskSeverity === "حرج" ? "border-destructive/30 bg-destructive/10 text-destructive" : "border-warning/30 bg-warning/10 text-warning"
                )}
              >
                مستوى الخطورة: {question.riskSeverity}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-destructive/5 border border-destructive/20 space-y-1">
                <span className="font-bold text-destructive flex items-center gap-1">
                  <AlertTriangle className="w-3.5 h-3.5" />
                  المؤشر الأحمر والثغرة الرقابية المكشوفة:
                </span>
                <p className="text-muted-foreground leading-relaxed">
                  {question.redFlagIdentified}
                </p>
              </div>

              <div className="p-3 rounded-xl bg-primary/5 border border-primary/20 space-y-1">
                <span className="font-bold text-primary flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  إجراء الفحص الميداني المؤيد للتحقق (Audit Procedure):
                </span>
                <p className="text-muted-foreground leading-relaxed">
                  {question.verificationProcedure}
                </p>
              </div>
            </div>

            {/* Next question / Completion */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-2 border-t border-border/60">
              <span className="text-[11px] text-muted-foreground">
                المعيار الدولي: IIA 2024 Standard 13.1 (Engagement Planning & Walkthroughs)
              </span>

              <div className="flex items-center gap-2">
                {onSendFindingToFormatter && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      onSendFindingToFormatter({
                        condition: `إفادة ${scenario.auditeeRole}: "${question.auditeeAnswer}"`,
                        criteria: `معايير الحوكمة ولائحة الصلاحيات لـ ${scenario.processName}`,
                        cause: question.redFlagIdentified,
                        consequence: `انكشاف رقابي بمستوى خطورة (${question.riskSeverity}) وإمكانية اختراق الضوابط الرقابية`,
                        action: question.verificationProcedure
                      });
                      toast.success("تم نقل وقائع المقابلة إلى صائغ الملاحظات (5 C's)");
                    }}
                    className="text-xs font-bold gap-1.5 rounded-xl border-primary/30 text-primary hover:bg-primary/10 cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>تحويل لصائغ الملاحظات (5 C's)</span>
                  </Button>
                )}

                {currentQIndex < scenario.questions.length - 1 ? (
                  <Button
                    size="sm"
                    onClick={handleNextQuestion}
                    className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 rounded-xl cursor-pointer"
                  >
                    <span>السؤال التالي</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      toast.success("تم استكمال المقابلة الاستكشافية بنجاح! يمكنك نسخ المذكرة لورقة العمل.");
                    }}
                    className="text-xs font-bold gap-1 rounded-xl border-success/30 text-success"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>اكتملت المقابلة بنجاح ✓</span>
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
