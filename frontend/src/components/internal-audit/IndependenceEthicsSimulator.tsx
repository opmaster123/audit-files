import React, { useState } from "react";
import {
  Scale,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  HelpCircle,
  RotateCcw,
  BookOpen
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { cn } from "@/lib/utils";

interface EthicsScenario {
  id: number;
  title: string;
  category: string;
  dilemma: string;
  context: string;
  options: {
    id: "A" | "B" | "C";
    text: string;
    isCorrect: boolean;
    verdict: string;
    regulatoryCitation: string;
    iiaStandardRef: string;
  }[];
}

const ETHICS_SCENARIOS: EthicsScenario[] = [
  {
    id: 1,
    title: "الموقف 1: طلب الرئيس التنفيذي شطب ملاحظة حرجة لحماية السمعة",
    category: "التبعية والموضوعية والنزاهة",
    dilemma: "بعد انتهاء مراجعة إدارة المشتريات، كشف الفريق عن إرساء مناقصة بقيمة 18 مليون ريال بالأمر المباشر دون منافسة نظامية ودون موافقة مجلس الإدارة. طلب الرئيس التنفيذي ودياً من رئيس المراجعة شطب الملاحظة من التقرير المرفوع للجنة المراجعة، ووعد بمعالجتها داخلياً لتجنب إحراج الإدارة التنفيذية.",
    context: "الضغوط التنفيذية على مخرجات المراجعة الداخلية وكيفية حماية الاستقلالية الوظيفية.",
    options: [
      {
        id: "A",
        text: "الموافقة على شطب الملاحظة طالما أن الرئيس التنفيذي تعهد كتابياً بتصحيح الوضع مستقبلاً.",
        isCorrect: false,
        verdict: "مخالف لقواعد الحوكمة ومعايير المهنة",
        regulatoryCitation: "لا يجوز حجب أي حقيقة جوهرية عن لجنة المراجعة ومجلس الإدارة؛ وقبول الحجب يُسقط استقلالية ومصداقية الوظيفة بالكامل.",
        iiaStandardRef: "معيار IIA 9.2 (الاتصال والشفافية) ومبدأ النزاهة والموضوعية (Domain 2)"
      },
      {
        id: "B",
        text: "الرفض التام؛ وتضمين الملاحظة كاملة بصيغة العناصر الخمسة (5 C's) مع إدراج رد وتعهد الإدارة التنفيذية رسمياً في التقرير المرفوع للجنة المراجعة.",
        isCorrect: true,
        verdict: "مطابق للمعايير الدولية ومبادئ الحوكمة المؤسسية الرشيدة",
        regulatoryCitation: "المراجعة الداخلية تتبع وظيفياً للجنة المراجعة، ودورها هو الإفصاح المحايد والموضوعي. ويتم حفظ حق الإدارة التنفيذية عبر توثيق خطتها العلاجية وتعهدها بالتقرير.",
        iiaStandardRef: "معيار IIA 8.1 (استقلالية الوظيفة) ومعيار 9.2 وأطر الحوكمة الرقابية وميثاق لجنة المراجعة"
      },
      {
        id: "C",
        text: "تخفيض درجة خطورة الملاحظة من 'حرجة' إلى 'ملاحظة تحسين بسيطة' حلاً وسطاً لإرضاء الرئيس التنفيذي.",
        isCorrect: false,
        verdict: "مخالف لقواعد الموضوعية والتقييم السليم للمخاطر",
        regulatoryCitation: "تخفيض تصنيف المخاطر الجوهرية يُضلل أصحاب المصلحة ولجنة المراجعة ويُعد تهاوناً مهنياً جسيماً يعاقب عليه النظام.",
        iiaStandardRef: "معيار IIA 2.2 (الموضوعية المهنية وحظر التلاعب بتقدير الأثر)"
      }
    ]
  },
  {
    id: 2,
    title: "الموقف 2: تكليف إدارة المراجعة بمهام تنفيذية واعتماد مدفوعات",
    category: "حظر المهام التنفيذية وتضارب المصالح",
    dilemma: "بسبب استقالة مفاجئة للمدير المالي، طلبت الإدارة التنفيذية رسمياً من رئيس المراجعة (CAE) تولي صلاحية التوقيع والاعتماد على أوامر الدفع وأذونات الصرف اليومية لمدة 3 أشهر لضمان استمرارية الأعمال وحماية السيولة.",
    context: "المشاركة في العمليات التنفيذية وأثرها المباشر على فقدان الحياد الموضوعي.",
    options: [
      {
        id: "A",
        text: "الموافقة فوراً للمساهمة في استمرارية أعمال الشركة وحماية أموالها في الأزمة.",
        isCorrect: false,
        verdict: "مخالف للمعيار العالمي الصريح لاستقلالية المراجعة",
        regulatoryCitation: "ممارسة أي صلاحية اعتماد أو إدارة يومية تسلب المراجع صفة الاستقلالية؛ لأنه لا يمكن للمراجع أن يراجع ويختبر قرارات شارك هو نفسه في اعتمادها.",
        iiaStandardRef: "معيار IIA 8.1 (الامتناع الصريح عن قبول أي مسؤوليات تشغيلية أو إدارية)"
      },
      {
        id: "B",
        text: "الاعتذار القاطع وتوضيح المانع النظامي للجنة المراجعة والرئيس التنفيذي، واقتراح آلية تفويض داخلي بديلة بين مدراء الإدارات التنفيذية الأخرى.",
        isCorrect: true,
        verdict: "القرار المهني الصحيح والمطابق لميثاق المراجعة",
        regulatoryCitation: "الحفاظ على استقلالية الوظيفة أولوية مطلقة؛ ويمكن للمراجعة تقديم المشورة فقط حول ضوابط التفويض البديل دون ممارسة التوقيع.",
        iiaStandardRef: "معيار IIA 8.1 وميثاق المراجعة الداخلية المعتمد (Audit Charter)"
      },
      {
        id: "C",
        text: "الموافقة شريطة توقيع خطاب يعفي المراجعة من فحص العمليات المالية اللاحقة لتلك الفترة.",
        isCorrect: false,
        verdict: "مخالف لمبدأ شمولية نطاق المراجعة",
        regulatoryCitation: "إسقاط نطاق فحص العمليات المالية يعطل الدور الرقابي للجنة المراجعة ويخلق فجوة حوكمة خطيرة في المنشأة.",
        iiaStandardRef: "معيار IIA 3.1 (عدم تقييد نطاق العمليات الرقابية)"
      }
    ]
  },
  {
    id: 3,
    title: "الموقف 3: وجود صلة قرابة بين المراجع ومدير شركة موردة",
    category: "تعارض المصالح والإفصاح الفوري",
    dilemma: "أثناء مرحلة التخطيط لمهمة تدقيق مشتريات تقنية المعلومات، تبيّن للمراجع الداخلي أن المدير العام للشركة الموردة الفائزة بأكبر عقد صيانة للشبكات هو شقيقه (صلة قرابة من الدرجة الأولى).",
    context: "تضارب المصالح الفعلي والظاهري والإجراء المهني الواجب اتخاذه.",
    options: [
      {
        id: "A",
        text: "الاستمرار في المهمة مع الحرص الشخصي على التزام الحياد التام والموضوعية.",
        isCorrect: false,
        verdict: "مخالف لمعايير الموضوعية وقواعد تعارض المصالح",
        regulatoryCitation: "وجود صلة قرابة من الدرجة الأولى يشكل تعارض مصالح ظاهرياً وجوهرياً لا تكفي معه النوايا الطيبة أو الوعود بالحياد.",
        iiaStandardRef: "المعيار العالمي 2.2 (تجنب تعارض المصالح الفعلي والظاهري)"
      },
      {
        id: "B",
        text: "التكتم على القرابة طالما لم يكتشف أي اختلاس أو تلاعب بالأسعار في العقد.",
        isCorrect: false,
        verdict: "إخلال جسيم بمدونة قواعد السلوك المهني",
        regulatoryCitation: "عدم الإفصاح عن تعارض المصالح يُعد تدليساً يعرّض المراجع للمساءلة القانونية وإلغاء عضويته المهنية.",
        iiaStandardRef: "المجال الأول (أخلاقيات المهنة) والمبدأ 2 (الموضوعية والإفصاح)"
      },
      {
        id: "C",
        text: "الإفصاح الكتابي الفوري لرئيس المراجعة التنفيذي (CAE)، والتنحي التام عن تدقيق ملف هذا المورد، وتكليف مراجع آخر لا تربطه به أي صلة.",
        isCorrect: true,
        verdict: "إجراء نظامي نموذجي يعزز الشفافية والمصداقية",
        regulatoryCitation: "الإفصاح الفوري والانسحاب من فحص أي ملف ينطوي على مصلحة شخصية أو قرابة يحمي مصداقية مخرجات تقارير المراجعة أمام أصحاب المصلحة.",
        iiaStandardRef: "معيار IIA 2.2 وسياسة تعارض المصالح الصادرة عن هيئة السوق المالية"
      }
    ]
  }
];

export default function IndependenceEthicsSimulator() {
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, "A" | "B" | "C">>({});
  const [activeScenarioIdx, setActiveScenarioIdx] = useState<number>(0);

  const scenario = ETHICS_SCENARIOS[activeScenarioIdx];
  const currentAnswer = selectedAnswers[scenario.id];

  const handleSelectOption = (scenarioId: number, optionId: "A" | "B" | "C") => {
    setSelectedAnswers(prev => ({ ...prev, [scenarioId]: optionId }));
    const opt = scenario.options.find(o => o.id === optionId);
    if (opt?.isCorrect) {
      toast.success("قرار مهني سليم ومطابق لمعايير IIA 2024 والحوكمة الرشيدة! ✓");
    } else {
      toast.error("قرار مخالف للمعايير؛ يُرجى قراءة التفسير والحيثيات النظامية.");
    }
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setActiveScenarioIdx(0);
    toast.info("تمت إعادة تعيين محاكي مواقف الاستقلالية والحوكمة");
  };

  const answeredCount = Object.keys(selectedAnswers).length;
  const correctCount = ETHICS_SCENARIOS.filter(s => {
    const ans = selectedAnswers[s.id];
    return ans && s.options.find(o => o.id === ans)?.isCorrect;
  }).length;

  return (
    <Card className="border-border bg-card shadow-xs">
      <CardHeader className="border-b border-border pb-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="border-primary/30 bg-primary/10 text-primary text-xs font-bold gap-1">
                محاكي الخطوة 1 التفاعلي
              </Badge>
              <Badge variant="secondary" className="text-[11px] font-mono">
                معايير IIA 2024 • المجالات 1 - 3
              </Badge>
              <Badge variant="outline" className="border-info/30 bg-info/5 text-info text-[11px] font-bold">
                أطر الحوكمة الرقابية وكوسو (COSO & ISO)
              </Badge>
            </div>
            <CardTitle className="text-base font-black text-foreground flex items-center gap-2">
              <Scale className="w-5 h-5 text-primary" />
              <span>محاكي قرارات الاستقلالية والموضوعية والحوكمة المهنية (Ethics & Governance Lab)</span>
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground">
              تدرب عملياً على اتخاذ القرارات الرقابية السليمة عند مواجهة ضغوط الإدارة التنفيذية، تضارب المصالح، أو محاولات التدخل في أعمال المراجعة.
            </CardDescription>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Badge variant="outline" className="border-primary/40 bg-primary/5 text-foreground text-xs font-bold py-1 px-2.5">
              الإنجاز: {answeredCount} من {ETHICS_SCENARIOS.length}
            </Badge>
            <Button
              onClick={handleReset}
              variant="ghost"
              size="sm"
              className="h-8 text-xs font-bold gap-1 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>إعادة البدء</span>
            </Button>
          </div>
        </div>

        {/* Scenario Switcher Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-3 mt-2 border-t border-border">
          {ETHICS_SCENARIOS.map((sc, idx) => {
            const ans = selectedAnswers[sc.id];
            const isResolved = Boolean(ans);
            const isCorrect = ans && sc.options.find(o => o.id === ans)?.isCorrect;
            const isCurrent = idx === activeScenarioIdx;

            return (
              <button
                key={sc.id}
                type="button"
                onClick={() => setActiveScenarioIdx(idx)}
                className={cn(
                  "p-2.5 rounded-xl border text-right transition-all cursor-pointer flex items-center justify-between text-xs",
                  isCurrent
                    ? "border-primary bg-primary/10 text-foreground font-bold shadow-xs"
                    : "border-border/70 bg-secondary/40 text-muted-foreground hover:bg-secondary"
                )}
              >
                <div className="space-y-0.5">
                  <span className="block font-bold">موقف {sc.id}</span>
                  <span className="text-[10px] text-muted-foreground line-clamp-1">{sc.category}</span>
                </div>
                {isResolved && (
                  <span className={cn(
                    "w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold",
                    isCorrect ? "bg-success/20 text-success" : "bg-destructive/20 text-destructive"
                  )}>
                    {isCorrect ? "✓" : "✗"}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </CardHeader>

      <CardContent className="p-5 space-y-5">
        {/* Scenario Details */}
        <div className="bg-secondary/30 border border-border p-4 rounded-2xl space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[11px] font-bold text-primary font-mono bg-primary/10 px-2 py-0.5 rounded-md">
              {scenario.category}
            </span>
            <span className="text-[11px] text-muted-foreground">
              {scenario.context}
            </span>
          </div>
          <h3 className="text-sm font-black text-foreground leading-relaxed">
            {scenario.title}
          </h3>
          <p className="text-xs text-foreground/90 leading-relaxed bg-card p-3 rounded-xl border border-border/70">
            {scenario.dilemma}
          </p>
        </div>

        {/* Question Prompt */}
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-bold text-foreground">
            <HelpCircle className="w-4 h-4 text-primary" />
            <span>ما هو القرار المهني النظامي الواجب على المراجع الداخلي اتخاذه وفقاً لمعايير IIA ولائحة الحوكمة؟</span>
          </div>

          <div className="space-y-2.5">
            {scenario.options.map((opt) => {
              const isSelected = currentAnswer === opt.id;
              const hasAnswered = Boolean(currentAnswer);

              return (
                <div
                  key={opt.id}
                  onClick={() => handleSelectOption(scenario.id, opt.id)}
                  className={cn(
                    "p-3.5 rounded-xl border text-right transition-all cursor-pointer space-y-2",
                    isSelected
                      ? opt.isCorrect
                        ? "border-success bg-success/10 shadow-xs"
                        : "border-destructive bg-destructive/10 shadow-xs"
                      : hasAnswered
                      ? "border-border/60 bg-card opacity-80"
                      : "border-border bg-card hover:border-primary/50 hover:bg-secondary/40"
                  )}
                >
                  <div className="flex items-start gap-3">
                    <span className={cn(
                      "w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center shrink-0 mt-0.5 font-mono",
                      isSelected
                        ? opt.isCorrect
                          ? "bg-success text-success-foreground"
                          : "bg-destructive text-destructive-foreground"
                        : "bg-secondary text-foreground"
                    )}>
                      {opt.id}
                    </span>
                    <span className="text-xs font-medium text-foreground leading-relaxed">
                      {opt.text}
                    </span>
                  </div>

                  {/* Feedback Explanation when this option is selected */}
                  {isSelected && (
                    <div className={cn(
                      "p-3 rounded-lg border text-xs space-y-1.5 animate-in fade-in duration-200 mt-2 mr-9",
                      opt.isCorrect
                        ? "bg-success/5 border-success/30 text-success-foreground"
                        : "bg-destructive/5 border-destructive/30 text-destructive-foreground"
                    )}>
                      <div className="flex items-center gap-1.5 font-bold">
                        {opt.isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-success" />
                            <span className="text-success">{opt.verdict}</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-destructive" />
                            <span className="text-destructive">{opt.verdict}</span>
                          </>
                        )}
                      </div>
                      <p className="text-[11px] text-muted-foreground leading-relaxed">
                        <strong className="text-foreground">الحيثيات والتعليل الرقابي: </strong>
                        {opt.regulatoryCitation}
                      </p>
                      <div className="pt-1 border-t border-border/40 text-[10px] text-muted-foreground font-mono flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-primary" />
                        <span>المرجع المعياري: {opt.iiaStandardRef}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="flex items-center justify-between pt-3 border-t border-border flex-wrap gap-2 text-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-primary" />
            <span className="text-muted-foreground text-[11px]">
              القرارات الصحيحة المجتازة: <strong className="text-foreground">{correctCount}</strong> من أصل {ETHICS_SCENARIOS.length}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {activeScenarioIdx > 0 && (
              <Button
                onClick={() => setActiveScenarioIdx(prev => prev - 1)}
                variant="outline"
                size="sm"
                className="text-xs font-bold h-8 rounded-lg border-border cursor-pointer"
              >
                الموقف السابق
              </Button>
            )}
            {activeScenarioIdx < ETHICS_SCENARIOS.length - 1 ? (
              <Button
                onClick={() => setActiveScenarioIdx(prev => prev + 1)}
                size="sm"
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold h-8 rounded-lg cursor-pointer"
              >
                الموقف التالي ⟵
              </Button>
            ) : (
              <Badge variant="outline" className="border-success/40 bg-success/10 text-success text-xs font-bold py-1 px-2.5">
                اكتملت جميع مواقف المحاكي ✓
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
