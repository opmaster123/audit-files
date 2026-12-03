// frontend/src/components/internal-audit/interview-training/ElevatorPitchBuilderSection.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Award,
  Check,
  Clock,
  Copy,
  Mic2,
  Pause,
  Play,
  RotateCcw,
  Save,
  Sparkles,
  UserCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  SectorAuditGuide,
  resolveEffectiveAchievements,
  resolveEffectivePlaybook,
} from "@/data/interviewTraining";

export const ELEVATOR_PITCH_STORAGE_KEY = "khutta_interview_elevator_pitch_v1";

export interface SavedElevatorPitchEntry {
  identity: string;
  sectorUnderstanding: string;
  topAchievement: string;
  first90DaysValue: string;
  fullScript: string;
  updatedAt: string;
}

interface ElevatorPitchBuilderSectionProps {
  activeSector: SectorAuditGuide;
  activeSubSectorId?: string | null;
  onNavigateSection?: (tabKey: string) => void;
  onPitchSaved?: (sectorId: string, script: string) => void;
}

function buildStarterBlocks(
  activeSector: SectorAuditGuide,
  activeSubSectorId?: string | null
): Omit<SavedElevatorPitchEntry, "updatedAt"> {
  const playbook = resolveEffectivePlaybook(activeSector.id, activeSubSectorId);
  const firstAch = resolveEffectiveAchievements(activeSector.id, activeSubSectorId)[0];
  const identity = `أنا مختص في المراجعة الداخلية وإدارة المخاطر والرقابة، أركز على ربط الفحص الميداني بالأثر المالي والحوكمة الرشيدة في ${activeSector.title}.`;
  const sectorUnderstanding = playbook.openingIntroPitch;
  const topAchievement = firstAch
    ? `ومن أبرز ما أنجزته: ${firstAch.title} — ${firstAch.achievedResult}`
    : "ومن أبرز ما أنجزته قيادة مراجعة شاملة لإحدى الدورات الحرجة أسفرت عن معالجة ثغرة فصل مهام وتقليص الفاقد التشغيلي بشكل موثق.";
  const first90DaysValue =
    "في أول 90 يوماً سأعمل على فهم العمليات الحرجة سريعاً وتحويل نتائج الفحص إلى قيمة مضافة وتوصيات عملية ملموسة.";
  const fullScript = [identity, sectorUnderstanding, topAchievement, first90DaysValue].join(
    "\n\n"
  );
  return {
    identity,
    sectorUnderstanding,
    topAchievement,
    first90DaysValue,
    fullScript,
  };
}

export default function ElevatorPitchBuilderSection({
  activeSector,
  activeSubSectorId,
  onNavigateSection,
  onPitchSaved,
}: ElevatorPitchBuilderSectionProps) {
  const pitchKey = activeSubSectorId || activeSector.id;
  const [savedMap, setSavedMap] = useState<Record<string, SavedElevatorPitchEntry>>(() => {
    try {
      const raw = localStorage.getItem(ELEVATOR_PITCH_STORAGE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  });

  const starter = useMemo(
    () => buildStarterBlocks(activeSector, activeSubSectorId),
    [activeSector, activeSubSectorId]
  );

  const existingSaved = savedMap[pitchKey];

  const [identity, setIdentity] = useState<string>(existingSaved?.identity || starter.identity);
  const [sectorUnderstanding, setSectorUnderstanding] = useState<string>(
    existingSaved?.sectorUnderstanding || starter.sectorUnderstanding
  );
  const [topAchievement, setTopAchievement] = useState<string>(
    existingSaved?.topAchievement || starter.topAchievement
  );
  const [first90DaysValue, setFirst90DaysValue] = useState<string>(
    existingSaved?.first90DaysValue || starter.first90DaysValue
  );
  const [fullScript, setFullScript] = useState<string>(
    existingSaved?.fullScript || starter.fullScript
  );
  const [isScriptManuallyEdited, setIsScriptManuallyEdited] = useState<boolean>(false);

  // 60-second visual practice timer (zero audio recorder)
  const [timerSeconds, setTimerSeconds] = useState<number>(60);
  const [timerRunning, setTimerRunning] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  // Sync when switching sector (if no manual saved pitch overrides it)
  useEffect(() => {
    const saved = savedMap[pitchKey];
    if (saved) {
      setIdentity(saved.identity);
      setSectorUnderstanding(saved.sectorUnderstanding);
      setTopAchievement(saved.topAchievement);
      setFirst90DaysValue(saved.first90DaysValue);
      setFullScript(saved.fullScript);
    } else {
      setIdentity(starter.identity);
      setSectorUnderstanding(starter.sectorUnderstanding);
      setTopAchievement(starter.topAchievement);
      setFirst90DaysValue(starter.first90DaysValue);
      setFullScript(starter.fullScript);
    }
    setIsScriptManuallyEdited(false);
    setTimerRunning(false);
    setTimerSeconds(60);
  }, [pitchKey, activeSector.id, activeSubSectorId, starter, savedMap]);

  // Countdown tick
  useEffect(() => {
    if (!timerRunning) return;
    const id = setInterval(() => {
      setTimerSeconds((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          toast.info("انتهت الـ 60 ثانية المخصصة للتعريف المهني!");
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [timerRunning]);

  const handleBlockChange = (
    setter: React.Dispatch<React.SetStateAction<string>>,
    field: "identity" | "sector" | "ach" | "val",
    nextVal: string
  ) => {
    setter(nextVal);
    if (!isScriptManuallyEdited) {
      const nextParts = [
        field === "identity" ? nextVal : identity,
        field === "sector" ? nextVal : sectorUnderstanding,
        field === "ach" ? nextVal : topAchievement,
        field === "val" ? nextVal : first90DaysValue,
      ];
      setFullScript(nextParts.filter(Boolean).join("\n\n"));
    }
  };

  const handleRebuildFromBlocks = () => {
    const assembled = [identity, sectorUnderstanding, topAchievement, first90DaysValue]
      .map((s) => s.trim())
      .filter(Boolean)
      .join("\n\n");
    setFullScript(assembled);
    setIsScriptManuallyEdited(false);
    toast.success("تم تجميع النص النهائي من الركائز الأربع بنجاح");
  };

  const handleSavePitch = () => {
    const cleanScript = fullScript.trim();
    if (!cleanScript) {
      toast.warning("يرجى كتابة نص التعريف أولاً قبل الحفظ.");
      return;
    }
    const entry: SavedElevatorPitchEntry = {
      identity,
      sectorUnderstanding,
      topAchievement,
      first90DaysValue,
      fullScript: cleanScript,
      updatedAt: new Date().toISOString().slice(0, 10),
    };
    const nextMap = { ...savedMap, [pitchKey]: entry };
    setSavedMap(nextMap);
    try {
      localStorage.setItem(ELEVATOR_PITCH_STORAGE_KEY, JSON.stringify(nextMap));
    } catch {
      // ignore storage quota errors
    }
    onPitchSaved?.(pitchKey, cleanScript);
    toast.success(`تم حفظ صيغتك الشخصية لـ ${activeSector.title} بنجاح`);
  };

  const handleResetToStarter = () => {
    setIdentity(starter.identity);
    setSectorUnderstanding(starter.sectorUnderstanding);
    setTopAchievement(starter.topAchievement);
    setFirst90DaysValue(starter.first90DaysValue);
    setFullScript(starter.fullScript);
    setIsScriptManuallyEdited(false);
    toast.success("تمت استعادة القالب الاسترشادي المخصص للقطاع");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullScript);
      setCopied(true);
      toast.success("تم نسخ صيغة التعريف المهني");
      setTimeout(() => setCopied(false), 1800);
    } catch {
      toast.error("تعذر النسخ التلقائي");
    }
  };

  const wordCount = fullScript.trim().split(/\s+/).filter(Boolean).length;
  const estimatedSeconds = Math.round((wordCount / 125) * 60);
  const paceStatus =
    estimatedSeconds < 35
      ? { label: "قصير — يُنصح بإضافة أثر رقمي", tone: "bg-warning/10 text-foreground border-warning/30" }
      : estimatedSeconds <= 68
      ? { label: "توقيت مثالي (45–65 ثانية)", tone: "bg-accent/50 text-primary border-primary/20" }
      : { label: "طويل نسبياً — اختصر الحشو", tone: "bg-destructive/10 text-destructive border-destructive/30" };

  return (
    <div className="space-y-6" dir="rtl">
      {/* الترويسة والتوجيه */}
      <Card className="relative overflow-hidden p-5 sm:p-7 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] shadow-sm space-y-4 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div className="flex items-start gap-3 sm:gap-3.5 flex-1 min-w-[260px]">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <Mic2 className="w-5 h-5" />
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-primary text-primary-foreground font-black text-sm hover:bg-primary px-3 py-0.5">
                  أداة الانطباع الأول • 60 ثانية
                </Badge>
                <Badge
                  variant="outline"
                  className="bg-card border-primary/20 text-foreground font-bold text-sm px-3 py-0.5"
                >
                  {activeSector.title}
                </Badge>
                {savedMap[activeSector.id] && (
                  <Badge className="bg-warning/10 text-foreground border border-warning/30 text-sm font-black hover:bg-warning/15 px-3 py-0.5">
                    محفوظ بنجاح ✓
                  </Badge>
                )}
              </div>
              <h3 className="text-lg sm:text-xl font-black text-foreground">
                صانع إجابة «عرّف عن نفسك في 60 ثانية»
              </h3>
              <p className="text-sm sm:text-base leading-[1.8] text-muted-foreground">
                السؤال الأول في 95% من المقابلات يحدّد نبرة الجلسة بالكامل. ابنِ صيغتك الشخصية بـ 4 أركان واضحة وتدرّب على إلقائها ضمن مؤقت الـ 60 ثانية، ثم احفظها للرجوع إليها ومراجعتها قبل المقابلة.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={handleResetToStarter}
              className="h-9 text-sm font-bold gap-2 bg-card hover:bg-secondary/60"
            >
              <RotateCcw className="w-4 h-4" />
              <span>القالب الاسترشادي</span>
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={handleSavePitch}
              className="h-9 text-sm font-black gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
            >
              <Save className="w-4 h-4" />
              <span>حفظ الصيغة</span>
            </Button>
          </div>
        </div>
      </Card>

      {/* البناء الرباعي + المعاينة والمؤقت */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* الجانب الأيمن: الأركان الأربعة */}
        <Card className="lg:col-span-7 relative overflow-hidden p-5 sm:p-7 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] shadow-sm space-y-5 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-border pb-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <span className="text-base sm:text-lg font-black text-foreground">
                1. صمم ركائز التعريف الأربعة (15 ثانية لكل ركن):
              </span>
            </div>
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={handleRebuildFromBlocks}
              className="h-9 text-sm font-bold text-primary hover:bg-accent/50"
            >
              إعادة تجميع النص النهائي
            </Button>
          </div>

          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-sm sm:text-base font-black text-foreground block">
                1. الهوية المهنية وسنوات الخبرة والمؤهلات
              </label>
              <Textarea
                rows={2}
                value={identity}
                onChange={(e) => handleBlockChange(setIdentity, "identity", e.target.value)}
                className="text-sm sm:text-base leading-[1.8] bg-secondary/40 border-border"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm sm:text-base font-black text-foreground block">
                2. فهمك لطبيعة ومخاطر {activeSector.title}
              </label>
              <Textarea
                rows={3}
                value={sectorUnderstanding}
                onChange={(e) =>
                  handleBlockChange(setSectorUnderstanding, "sector", e.target.value)
                }
                className="text-sm sm:text-base leading-[1.8] bg-secondary/40 border-border"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm sm:text-base font-black text-foreground block">
                3. أقوى إنجاز عملي بالأرقام تفتخر به
              </label>
              <Textarea
                rows={2}
                value={topAchievement}
                onChange={(e) => handleBlockChange(setTopAchievement, "ach", e.target.value)}
                className="text-sm sm:text-base leading-[1.8] bg-secondary/40 border-border"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-sm sm:text-base font-black text-foreground block">
                4. القيمة التي ستضيفها للمؤسسة في أول 90 يوماً
              </label>
              <Textarea
                rows={2}
                value={first90DaysValue}
                onChange={(e) => handleBlockChange(setFirst90DaysValue, "val", e.target.value)}
                className="text-sm sm:text-base leading-[1.8] bg-secondary/40 border-border"
              />
            </div>
          </div>
        </Card>

        {/* الجانب الأيسر: النص الكامل + مؤقت التدريب + مقياس الطول */}
        <Card className="lg:col-span-5 relative overflow-hidden p-5 sm:p-7 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] shadow-sm space-y-5 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
          <div className="flex items-center justify-between flex-wrap gap-2 border-b border-border pb-4">
            <span className="text-base sm:text-lg font-black text-foreground">
              2. النص النهائي للإلقاء
            </span>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={handleCopy}
              className="h-9 text-sm font-bold gap-1.5 bg-card hover:bg-secondary/60"
            >
              {copied ? (
                <Check className="w-4 h-4 text-primary" />
              ) : (
                <Copy className="w-4 h-4" />
              )}
              <span>نسخ</span>
            </Button>
          </div>

          <Textarea
            rows={8}
            value={fullScript}
            onChange={(e) => {
              setFullScript(e.target.value);
              setIsScriptManuallyEdited(true);
            }}
            className="bg-card border-border text-sm sm:text-base leading-[1.8]"
          />

          {/* مقياس عدد الكلمات والزمن المقدر */}
          <div className="p-4 rounded-2xl bg-secondary/40 border border-border space-y-2.5 text-sm sm:text-base leading-[1.8]">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <span className="font-bold text-foreground/85">عدد الكلمات / المدة المقدرة:</span>
              <span className="font-mono font-black text-foreground">
                {wordCount} كلمة • ~{estimatedSeconds} ثانية
              </span>
            </div>
            <Badge className={cn("text-sm font-bold border px-3 py-0.5", paceStatus.tone)}>
              {paceStatus.label}
            </Badge>
          </div>

          {/* مؤقت تدريب 60 ثانية */}
          <div className="p-4 sm:p-5 rounded-2xl bg-accent/50 border border-primary/20 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm sm:text-base font-black text-foreground flex items-center gap-2">
                <Clock className="w-4 h-4 text-primary shrink-0" />
                <span>مؤقت التمرين على الإلقاء:</span>
              </span>
              <div className="flex items-center gap-2">
                {timerRunning && (
                  <span
                    className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span
                  className={cn(
                    "text-xl font-mono font-black",
                    timerSeconds <= 10 && timerRunning ? "text-destructive" : "text-primary"
                  )}
                >
                  00:{String(timerSeconds).padStart(2, "0")}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                size="sm"
                onClick={() => setTimerRunning((r) => !r)}
                className="flex-1 h-9 text-sm font-black gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground"
              >
                {timerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{timerRunning ? "إيقاف مؤقت" : "ابدأ العد (60 ثانية)"}</span>
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  setTimerRunning(false);
                  setTimerSeconds(60);
                }}
                className="h-9 text-sm font-bold bg-card hover:bg-secondary/60"
              >
                ضبط 60ث
              </Button>
            </div>
          </div>

          {/* أزرار الانتقال للخطوة التالية */}
          {onNavigateSection && (
            <div className="pt-3 border-t border-border flex items-center justify-between flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => {
                  handleSavePitch();
                  onNavigateSection("achievements");
                }}
                className="h-9 text-sm font-black gap-1.5 bg-warning/10 hover:bg-warning/20 border-warning/30 text-foreground"
              >
                <Award className="w-4 h-4 text-warning" />
                <span>التالي: استعرض الإنجازات الـ 10</span>
              </Button>
              <Button
                type="button"
                size="sm"
                variant="ghost"
                onClick={() => {
                  handleSavePitch();
                  onNavigateSection("full_panel_exam");
                }}
                className="h-9 text-sm font-black gap-1.5 text-primary hover:bg-accent/50"
              >
                <Sparkles className="w-4 h-4" />
                <span>المقابلة الكاملة</span>
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
