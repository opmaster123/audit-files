// frontend/src/components/internal-audit/interview-training/FullPanelExamSection.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  ClipboardCheck,
  Clock,
  Eye,
  EyeOff,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  SectorAuditGuide,
  getSmartCommitteeQuestions,
  resolveEffectiveAchievements,
  resolveEffectivePlaybook,
} from "@/data/interviewTraining";
import {
  ELEVATOR_PITCH_STORAGE_KEY,
  type SavedElevatorPitchEntry,
} from "./ElevatorPitchBuilderSection";

interface ExamRoundPrompt {
  roundNumber: number;
  timeWindowLabel: string;
  durationSeconds: number;
  interviewerRole: string;
  title: string;
  question: string;
  professionalAnswer: string;
  fixTabKey: string;
  fixButtonLabel: string;
}

interface FullPanelExamSectionProps {
  activeSector: SectorAuditGuide;
  activeSubSectorId?: string | null;
  onNavigateSection: (tabKey: string) => void;
}

const SHORT_ROUND_LABELS = [
  "1. التعريف",
  "2. المعايير",
  "3. القطاع",
  "4. حالة مصغرة",
  "5. إنجاز وضغط",
  "6. أسئلتك للجنة",
];

function buildRoundsForContext(
  activeSector: SectorAuditGuide,
  activeSubSectorId?: string | null
): ExamRoundPrompt[] {
  const playbook = resolveEffectivePlaybook(activeSector.id, activeSubSectorId);
  const sectorAchievements = resolveEffectiveAchievements(activeSector.id, activeSubSectorId);
  const smartQuestions = getSmartCommitteeQuestions(activeSector.id);
  const pitchKey = activeSubSectorId || activeSector.id;

  let savedPitch = playbook.openingIntroPitch;
  try {
    const raw = localStorage.getItem(ELEVATOR_PITCH_STORAGE_KEY);
    if (raw) {
      const map = JSON.parse(raw) as Record<string, SavedElevatorPitchEntry>;
      if (map[pitchKey]?.fullScript) {
        savedPitch = map[pitchKey].fullScript;
      } else if (map[activeSector.id]?.fullScript) {
        savedPitch = map[activeSector.id].fullScript;
      }
    }
  } catch {
    // ignore storage read errors
  }

  const sectorQ =
    playbook.questions[0]?.question ||
    `ما أعلى ثلاثة مخاطر تشغيلية ورقابية تفحصها عند مراجعة ${activeSector.title}؟`;
  const sectorAnswer =
    playbook.questions[0]?.modelAnswer || activeSector.operatingManual.howSectorOperates;

  const firstAch = sectorAchievements[0];
  const caseStudy = activeSector.integratedCaseStudy;

  return [
    {
      roundNumber: 1,
      timeWindowLabel: "الدقيقة 0–3",
      durationSeconds: 90,
      interviewerRole: "رئيس لجنة المقابلة",
      title: "الانطباع الأول: عرّف عن نفسك واربط خبرتك بالقطاع",
      question: `أهلاً بك في مقابلة وظيفة المراجعة الداخلية في ${activeSector.title}. حدّثنا خلال دقيقة واحدة: من أنت مهنياً، وما الذي يجعلك مناسباً لبيئة ${activeSector.title} تحديداً؟`,
      professionalAnswer: savedPitch,
      fixTabKey: "elevator_pitch",
      fixButtonLabel: "تطوير صيغة الـ 60 ثانية",
    },
    {
      roundNumber: 2,
      timeWindowLabel: "الدقيقة 3–10",
      durationSeconds: 180,
      interviewerRole: "مدير إدارة المراجعة الفنية",
      title: "العمق الفني والمعياري في المراجعة الداخلية (GIAS 2024 & 5Cs)",
      question:
        "كيف تنفّذ جولة الفهم (Walkthrough) وتقيّم تصميم وفاعلية الضوابط، وكيف تصيغ الملاحظة بهيكل 5Cs وتصل إلى السبب الجذري ثم تدير خلافاً فنياً في الاجتماع الختامي؟",
      professionalAnswer:
        "أبدأ بجولة الفهم (Walkthrough) بتتبع معاملة واحدة من بدايتها لنهايتها للتحقق من تصميم الضابط وفصل المهام، ثم أرتّب أدلة الإثبات حسب قوتها (استعلام النظام المباشر والمصادقات الخارجية أقوى من التقارير المعدّة يدوياً). وعند رصد انحراف أصيغه بهيكل 5Cs: الحالة الفعلية موثقة بعينة الفحص، المعيار المعتمد، السبب الجذري باستخدام تحليل (لماذا 5 مرات) بدلاً من الاكتفاء بعَرَض الخطأ، الأثر المالي أو التشغيلي الكمي، وتوصية وقائية مانعة للتكرار. وفي الاجتماع الختامي أستند إلى الدليل الموثّق والمعيار دون تنازل عن جوهر الملاحظة مع توثيق خطة التصحيح وتاريخ الإغلاق، أو التصعيد وفق سياسة حوكمة المراجعة.",
      fixTabKey: "sec9",
      fixButtonLabel: "مراجعة التأسيس وتقارير 5C",
    },
    {
      roundNumber: 3,
      timeWindowLabel: "الدقيقة 10–16",
      durationSeconds: 180,
      interviewerRole: `خبير العمليات في ${activeSector.title}`,
      title: `الاختبار التخصصي في عمليات ومخاطر ${activeSector.title}`,
      question: sectorQ,
      professionalAnswer: sectorAnswer,
      fixTabKey: "sec7",
      fixButtonLabel: `مراجعة أسئلة ${activeSector.title}`,
    },
    {
      roundNumber: 4,
      timeWindowLabel: "الدقيقة 16–21",
      durationSeconds: 240,
      interviewerRole: "رئيس فريق المراجعة الميدانية",
      title: `حالة عملية مصغرة: ${caseStudy.title}`,
      question: `${caseStudy.description}\n\nالمطلوب باختصار مركز: (1) ما أعلى خطرين في هذا الموقف؟ (2) ما أهم اختبارين أو إجرائين ستنفذهما فوراً؟ (3) ما الدليل القاطع الذي تطلبه؟`,
      professionalAnswer: `إجراءات المراجعة المقترحة: ${caseStudy.auditProcedures
        .slice(0, 3)
        .join(" • ")}\n\nالسبب الجذري للمشكلة: ${caseStudy.auditFinding.rootCause}\n\nالتوصية الجوهرية: ${caseStudy.auditFinding.recommendation}`,
      fixTabKey: "sec11",
      fixButtonLabel: "تدرب في مختبر الحالات",
    },
    {
      roundNumber: 5,
      timeWindowLabel: "الدقيقة 21–26",
      durationSeconds: 180,
      interviewerRole: "مدير الموارد البشرية والشريك الرقابي",
      title: "الإنجاز العملي تحت التشكيك والضغط",
      question: `اذكر لنا أقوى إنجاز حققته في بيئة ${activeSector.title} (أو ما يماثلها) مع التحدي ودورك الشخصي والنتيجة المقاسة، وكيف تتصرف لو شكّك مدير القسم في دقة أرقام ملاحظتك أمام اللجنة؟`,
      professionalAnswer: firstAch
        ? `نموذج احترافي (${firstAch.title}):\n- التحدي: ${firstAch.challenge}\n- الإجراء: ${firstAch.actionTaken}\n- الدور الشخصي: ${firstAch.personalRole}\n- النتيجة: ${firstAch.achievedResult}\n- القيمة المضافة: ${firstAch.organizationalValue}\n- عند التشكيك في الأرقام: أعرض أوراق العمل ومصدر البيانات الخام من النظام بهدوء وموضوعية قبل الاجتماع الختامي لتثبيت الحقيقة دون جدال شخصي.`
        : "اعرض الموقف ودورك الفردي والأدلة والنتيجة الرقمية، وأثبت ثباتك المهني بالدليل الموضوعي عند أي ضغط.",
      fixTabKey: "achievements",
      fixButtonLabel: "استعراض الإنجازات الـ 10",
    },
    {
      roundNumber: 6,
      timeWindowLabel: "الدقيقة 26–30",
      durationSeconds: 120,
      interviewerRole: "رئيس لجنة التوظيف",
      title: "نهاية المقابلة: أسئلتك الاستراتيجية للجنة",
      question:
        "وصلنا لختام المقابلة، والآن المجال لك: ما أهم 2–3 أسئلة استراتيجية ستطرحها على اللجنة لتعكس فهمك للمخاطر والأولويات؟ (تجنب الأسئلة البديهية عن الإجازات).",
      professionalAnswer: smartQuestions
        .slice(0, 3)
        .map((sq, i) => `${i + 1}. ${sq.question} (لماذا؟ ${sq.whyItImpressing})`)
        .join("\n"),
      fixTabKey: "sec7",
      fixButtonLabel: "مراجعة أسئلة القطاع",
    },
  ];
}

export default function FullPanelExamSection({
  activeSector,
  activeSubSectorId,
  onNavigateSection,
}: FullPanelExamSectionProps) {
  const rounds = useMemo(
    () => buildRoundsForContext(activeSector, activeSubSectorId),
    [activeSector, activeSubSectorId]
  );

  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [revealedRounds, setRevealedRounds] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState<number>(rounds[0]?.durationSeconds || 90);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);

  const currentRound = rounds[currentIdx] || rounds[0];
  const isRevealed = Boolean(revealedRounds[currentRound.roundNumber]);

  useEffect(() => {
    setCurrentIdx(0);
    setRevealedRounds({});
    setTimerRunning(false);
    setSecondsLeft(rounds[0]?.durationSeconds || 90);
  }, [activeSector.id, activeSubSectorId, rounds]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          toast.info("انتهى الوقت المقترح لهذه الجولة — يمكنك الضغط على «إظهار الإجابة».");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const goToRound = (targetIdx: number) => {
    const safeIdx = Math.max(0, Math.min(rounds.length - 1, targetIdx));
    setCurrentIdx(safeIdx);
    setTimerRunning(false);
    setSecondsLeft(rounds[safeIdx].durationSeconds);
  };

  const mins = Math.floor(secondsLeft / 60);
  const secs = secondsLeft % 60;
  const progressPercent = Math.round(((currentIdx + 1) / rounds.length) * 100);

  return (
    <div className="space-y-5" dir="rtl">
      <Card className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] p-5 sm:p-6 shadow-sm before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30 space-y-4">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div className="flex items-center gap-3 flex-wrap">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className="bg-primary text-primary-foreground font-mono text-sm font-black px-3 py-1 hover:bg-primary gap-1.5">
                {timerRunning && (
                  <span className="w-2 h-2 rounded-full bg-primary-foreground animate-pulse shrink-0" />
                )}
                <span>الجولة {currentRound.roundNumber} / {rounds.length}</span>
              </Badge>
              <span className="text-sm font-bold text-muted-foreground">{currentRound.timeWindowLabel}</span>
              <Badge variant="outline" className="text-sm font-bold px-3 py-1 border-info/30 bg-info/10 text-foreground">
                {currentRound.interviewerRole}
              </Badge>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div
              className={cn(
                "px-3 py-1 rounded-xl border text-sm font-mono font-black flex items-center gap-1.5",
                secondsLeft <= 20 && timerRunning
                  ? "bg-destructive/10 border-destructive/30 text-destructive"
                  : "bg-secondary/50 border-border text-foreground"
              )}
            >
              {timerRunning && (
                <span
                  className={cn(
                    "w-2 h-2 rounded-full animate-pulse shrink-0",
                    secondsLeft <= 20 ? "bg-destructive" : "bg-primary"
                  )}
                />
              )}
              <Clock className="w-4 h-4" />
              <span>
                {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
              </span>
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setTimerRunning((r) => !r)}
              className="text-sm font-bold px-3 py-1 gap-1.5 bg-card cursor-pointer"
            >
              {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{timerRunning ? "إيقاف" : "تشغيل"}</span>
            </Button>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(currentRound.durationSeconds);
              }}
              aria-label="إعادة ضبط المؤقت"
              className="px-2.5 py-1 bg-card cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {rounds.map((r, rIdx) => {
            const isCurrent = rIdx === currentIdx;
            const wasRevealed = Boolean(revealedRounds[r.roundNumber]);
            return (
              <button
                key={r.roundNumber}
                type="button"
                onClick={() => goToRound(rIdx)}
                className={cn(
                  "px-3 py-1.5 rounded-lg border text-sm font-bold text-center transition-all cursor-pointer truncate",
                  isCurrent
                    ? "bg-primary text-primary-foreground border-primary font-black"
                    : wasRevealed
                    ? "bg-success/10 text-primary border-primary/25"
                    : "bg-secondary/50 text-muted-foreground border-border hover:bg-accent/50"
                )}
              >
                {SHORT_ROUND_LABELS[rIdx] || `الجولة ${r.roundNumber}`}
              </button>
            );
          })}
        </div>

        <Progress value={progressPercent} className="h-2 bg-secondary" />
      </Card>

      <Card className="p-5 sm:p-6 rounded-2xl border border-border bg-card shadow-2xs space-y-5">
        <div className="space-y-3">
          <h4 className="text-base sm:text-lg font-black text-foreground">{currentRound.title}</h4>
          <div className="p-4 sm:p-5 rounded-xl bg-info/10 border border-info/30 text-sm sm:text-base font-bold text-foreground/90 leading-[1.8] whitespace-pre-wrap">
            {currentRound.question}
          </div>
        </div>

        <div className="pt-1 print:hidden">
          <Button
            type="button"
            size="sm"
            onClick={() => {
              setTimerRunning(false);
              setRevealedRounds((prev) => ({
                ...prev,
                [currentRound.roundNumber]: !prev[currentRound.roundNumber],
              }));
            }}
            className={cn(
              "h-9 px-4 text-sm font-black gap-1.5 rounded-xl cursor-pointer",
              isRevealed
                ? "bg-secondary hover:bg-secondary/80 text-foreground border border-border"
                : "bg-primary hover:bg-primary/90 text-primary-foreground"
            )}
          >
            {isRevealed ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            <span>{isRevealed ? "إخفاء الإجابة" : "إظهار الإجابة"}</span>
          </Button>
        </div>

        {isRevealed && (
          <div className="space-y-3 pt-3 border-t border-border animate-in fade-in duration-150">
            <div className="p-4 sm:p-5 rounded-xl bg-gradient-to-br from-success/10 via-card to-info/10 border border-primary/25 space-y-2 text-sm sm:text-base leading-[1.8]">
              <strong className="text-primary font-black flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-primary shrink-0" />
                <span>الإجابة الاحترافية النموذجية:</span>
              </strong>
              <p className="text-foreground/90 leading-[1.8] whitespace-pre-wrap">
                {currentRound.professionalAnswer}
              </p>
            </div>

            <div className="flex justify-end print:hidden">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => onNavigateSection(currentRound.fixTabKey)}
                className="text-sm font-bold px-3 py-1 gap-1.5 bg-card hover:bg-accent cursor-pointer"
              >
                <span>{currentRound.fixButtonLabel}</span>
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </div>
          </div>
        )}

        <div className="pt-3 border-t border-border flex items-center justify-between flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant="ghost"
            disabled={currentIdx === 0}
            onClick={() => goToRound(currentIdx - 1)}
            className="text-sm font-bold px-3 py-1 gap-1.5 cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" />
            <span>الجولة السابقة</span>
          </Button>

          {currentIdx < rounds.length - 1 ? (
            <Button
              type="button"
              size="sm"
              onClick={() => goToRound(currentIdx + 1)}
              className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-black gap-1.5 rounded-xl cursor-pointer"
            >
              <span>الجولة التالية ({currentIdx + 2} / {rounds.length})</span>
              <ArrowLeft className="w-4 h-4" />
            </Button>
          ) : (
            <div className="flex items-center gap-2 flex-wrap">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setRevealedRounds({});
                  goToRound(0);
                }}
                className="text-sm font-bold px-3 py-1 gap-1.5 bg-card cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>البدء من الجولة الأولى</span>
              </Button>
              <Button
                type="button"
                size="sm"
                onClick={() => onNavigateSection("achievements")}
                className="px-4 py-2 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-black gap-1.5 rounded-xl cursor-pointer"
              >
                <Award className="w-4 h-4" />
                <span>استعراض الإنجازات المهنية</span>
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
