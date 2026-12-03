// src/components/internal-audit/StageOptionalQuizSwitch.tsx
// Dedicated Optional Self-Evaluation Quiz Switch & Interactive Assessment
// Tailored specifically for /map so trainees can evaluate their understanding comfortably and without friction.
// 100% Optional, zero barrier to entry, rich with instant pedagogical feedback citing GIAS 2024 / COSO / ACFE.

import React, { useState, useMemo } from "react";
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  ChevronDown,
  ChevronUp,
  RotateCcw,
  BookOpen,
  Award,
  Check,
  Scale
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  getStageQuiz,
  StageQuizPackage,
  StageQuizQuestion
} from "@/data/stageEvaluationQuizzesData";

export interface StageOptionalQuizSwitchProps {
  stageNumber: number;
  stageTitle?: string;
  className?: string;
  defaultExpanded?: boolean;
  hideHeader?: boolean;
  onClose?: () => void;
  onCompleted?: (scorePercent: number) => void;
}

export function StageOptionalQuizSwitch({
  stageNumber,
  stageTitle,
  className,
  defaultExpanded = false,
  hideHeader = false,
  onClose,
  onCompleted
}: StageOptionalQuizSwitchProps) {
  const [isExpanded, setIsExpanded] = useState<boolean>(defaultExpanded || hideHeader);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});

  const quizPackage: StageQuizPackage | undefined = useMemo(() => {
    return getStageQuiz(stageNumber);
  }, [stageNumber]);

  const questions = useMemo(() => quizPackage?.questions || [], [quizPackage]);
  const totalQuestions = questions.length;
  const answeredCount = Object.keys(selectedAnswers).length;

  const correctCount = useMemo(() => {
    if (!questions.length) return 0;
    let count = 0;
    questions.forEach((q) => {
      if (selectedAnswers[q.id] === q.correctOptionId) {
        count += 1;
      }
    });
    return count;
  }, [questions, selectedAnswers]);

  const scorePercent = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const isAllAnswered = totalQuestions > 0 && answeredCount === totalQuestions;

  const handleSelectOption = (questionId: string, optionId: string) => {
    setSelectedAnswers((prev) => {
      const next = { ...prev, [questionId]: optionId };
      if (Object.keys(next).length === totalQuestions && onCompleted && totalQuestions > 0) {
        let sc = 0;
        questions.forEach((q) => {
          if (next[q.id] === q.correctOptionId) sc += 1;
        });
        onCompleted(Math.round((sc / totalQuestions) * 100));
      }
      return next;
    });
  };

  const handleResetQuiz = () => {
    setSelectedAnswers({});
  };

  const handleToggleExpand = () => {
    setIsExpanded((prev) => !prev);
  };

  if (!quizPackage || questions.length === 0) {
    return null;
  }

  return (
    <div
      id={`stage${stageNumber}-optional-quiz-section`}
      data-quiz-switch="true"
      className={cn(
        "rounded-3xl border border-sky-400/30 bg-card overflow-hidden shadow-xs transition-all duration-300 scroll-mt-24",
        className
      )}
      dir="rtl"
    >
      {/* ========================================================================= */}
      {/* 1. QUIZ SWITCH HEADER (مفتاح مخصص للاختبارات بجوار مفتاح المستوى المتقدم)   */}
      {/* ========================================================================= */}
      {!hideHeader && (
        <div
        role="button"
        tabIndex={0}
        onClick={handleToggleExpand}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleToggleExpand();
          }
        }}
        className="w-full p-4 sm:p-5 text-right flex items-center justify-between gap-4 hover:bg-sky-500/[0.04] transition-colors cursor-pointer select-none bg-gradient-to-r from-card via-card to-sky-500/[0.05] group"
      >
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-sky-500/15 text-sky-600 dark:text-sky-400 border border-sky-400/30 flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
            <HelpCircle className="w-5 h-5 text-sky-600 dark:text-sky-400" />
          </div>
          <div className="space-y-0.5 truncate">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm sm:text-base font-black text-foreground">
                مفتاح الاختبار [اختياري] 📝: {stageTitle || quizPackage.stageTitle}
              </span>
              {answeredCount > 0 && (
                <Badge variant="outline" className="text-[10px] font-mono font-bold border-sky-300 text-sky-700 dark:text-sky-300">
                  {correctCount}/{totalQuestions} صحيحة ({scorePercent}%)
                </Badge>
              )}
            </div>
          </div>
        </div>

        <div className="w-8 h-8 rounded-xl bg-sky-500/10 text-sky-600 dark:text-sky-400 flex items-center justify-center shrink-0 group-hover:bg-sky-500/20 transition-colors">
          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
        </div>
      </div>
      )}

      {/* ========================================================================= */}
      {/* 2. EXPANDED INTERACTIVE QUIZ CONTENT                                      */}
      {/* ========================================================================= */}
      {isExpanded && (
        <div className="p-5 sm:p-7 border-t border-sky-400/25 space-y-6 bg-secondary/[0.08] animate-in fade-in duration-200">
          {/* Top Pedagogical Disclaimer Banner */}
          <div className="p-4 rounded-2xl bg-sky-500/10 border border-sky-400/25 flex items-center justify-between gap-3 flex-wrap shadow-2xs">
            <div className="flex items-center gap-2.5">
              <span className="text-xs sm:text-sm font-bold text-foreground">
                رحلتك ممتعة وشيقة بدون اختبارات إجبارية! هذا المسار صُمم طوعياً لمن يرغب في قياس استيعابه لسياقات المرحلة عملياً.
              </span>
            </div>
            <div className="flex items-center gap-2">
              {answeredCount > 0 && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleResetQuiz}
                  className="text-xs font-bold h-8 px-3 rounded-xl gap-1.5 border-border hover:bg-secondary cursor-pointer"
                  title="إعادة المحاولة ومسح الإجابات السابقة"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة المحاولة</span>
                </Button>
              )}
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  if (onClose) onClose();
                  else handleToggleExpand();
                }}
                className="text-xs font-bold h-8 px-2.5 rounded-xl text-sky-700 dark:text-sky-300 hover:bg-sky-500/15 cursor-pointer gap-1"
                title="إغلاق الاختبار والعودة للمسار الأساسي"
              >
                <ChevronUp className="w-4 h-4" />
                <span>إغلاق الاختبار</span>
              </Button>
            </div>
          </div>

          {/* Interactive Questions Stack */}
          <div className="space-y-6">
            {quizPackage.questions.map((q: StageQuizQuestion) => {
              const selectedOpt = selectedAnswers[q.id];
              const isAnswered = selectedOpt !== undefined;
              const isCorrect = selectedOpt === q.correctOptionId;

              return (
                <Card
                  key={q.id}
                  className={cn(
                    "p-5 sm:p-6 rounded-2xl border transition-all duration-200 space-y-4 shadow-2xs",
                    isAnswered
                      ? isCorrect
                        ? "border-success/40 bg-success/[0.03]"
                        : "border-destructive/30 bg-destructive/[0.02]"
                      : "border-border/80 bg-card hover:border-primary/40"
                  )}
                >
                  {/* Question Header & Scenario */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2 flex-wrap">
                      <div className="flex items-center gap-2">
                        <span className="w-7 h-7 rounded-xl bg-sky-500/15 text-sky-700 dark:text-sky-300 font-mono font-black text-xs flex items-center justify-center border border-sky-400/20">
                          {q.questionNumber}
                        </span>
                        <span className="text-xs font-mono font-bold text-muted-foreground">
                          سؤال السيناريو {q.questionNumber} من {totalQuestions}
                        </span>
                      </div>
                      <Badge variant="outline" className="text-[10px] font-mono font-bold border-border/80 text-muted-foreground">
                        {q.standardReference}
                      </Badge>
                    </div>

                    {q.scenario && (
                      <div className="p-3 rounded-xl bg-muted/40 border border-border/70 text-xs text-foreground/90 leading-relaxed font-medium">
                        <span className="font-bold text-foreground block mb-0.5">📌 سياق الحالة الواقعية:</span>
                        {q.scenario}
                      </div>
                    )}

                    <h4 className="text-sm sm:text-base font-black text-foreground leading-relaxed pt-1">
                      {q.question}
                    </h4>
                  </div>

                  {/* Options List */}
                  <div className="grid grid-cols-1 gap-2.5 pt-1">
                    {q.options.map((opt) => {
                      const isOptionSelected = selectedOpt === opt.id;
                      const isThisCorrect = opt.id === q.correctOptionId;

                      let optionStyle = "border-border/80 bg-background hover:bg-secondary/60 hover:border-border text-foreground";
                      if (isAnswered) {
                        if (isOptionSelected) {
                          optionStyle = isCorrect
                            ? "border-success bg-success/15 text-foreground ring-1 ring-success shadow-xs font-black"
                            : "border-destructive bg-destructive/15 text-foreground ring-1 ring-destructive shadow-xs font-black";
                        } else if (isThisCorrect) {
                          optionStyle = "border-success/60 bg-success/10 text-foreground font-bold";
                        } else {
                          optionStyle = "border-border/50 bg-background/50 text-muted-foreground opacity-60";
                        }
                      }

                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectOption(q.id, opt.id)}
                          className={cn(
                            "w-full p-3.5 sm:p-4 rounded-xl border text-right transition-all flex items-start gap-3 cursor-pointer select-none text-xs sm:text-sm leading-relaxed",
                            optionStyle
                          )}
                        >
                          <span
                            className={cn(
                              "w-6 h-6 rounded-lg font-mono font-black text-xs flex items-center justify-center shrink-0 border mt-0.5 transition-colors",
                              isOptionSelected
                                ? isCorrect
                                  ? "bg-success text-success-foreground border-success"
                                  : "bg-destructive text-destructive-foreground border-destructive"
                                : isAnswered && isThisCorrect
                                ? "bg-success/20 text-success border-success/40"
                                : "bg-muted/80 text-foreground border-border/80"
                            )}
                          >
                            {opt.id}
                          </span>

                          <span className="flex-1 font-medium">{opt.text}</span>

                          {isAnswered && isThisCorrect && (
                            <CheckCircle2 className="w-4 h-4 text-success shrink-0 mt-0.5" />
                          )}
                          {isAnswered && isOptionSelected && !isCorrect && (
                            <XCircle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Immediate Pedagogical Explanation Box (Shown as soon as answered) */}
                  {isAnswered && (
                    <div
                      className={cn(
                        "p-4 rounded-xl border animate-in fade-in duration-200 space-y-1.5 text-xs leading-relaxed",
                        isCorrect
                          ? "bg-success/10 border-success/30 text-foreground"
                          : "bg-amber-500/10 border-amber-500/30 text-foreground"
                      )}
                    >
                      <div className="flex items-center gap-1.5 font-black">
                        {isCorrect ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                            <span className="text-success font-black">إجابة صحيحة ومطابقة للمعايير المهنية ✓</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4 text-destructive shrink-0" />
                            <span className="text-destructive font-black">
                              إجابة غير دقيقة. الإجابة الصحيحة هي ({q.correctOptionId})
                            </span>
                          </>
                        )}
                      </div>
                      <p className="font-medium text-foreground/90 pt-0.5">
                        <strong className="font-bold text-foreground">الشرح المهني السليم: </strong>
                        {q.explanation}
                      </p>
                      <div className="text-[11px] font-mono text-muted-foreground pt-1 flex items-center gap-1">
                        <Scale className="w-3 h-3 text-sky-600 dark:text-sky-400" />
                        <span>المرجعية المعيارية: {q.standardReference}</span>
                      </div>
                    </div>
                  )}
                </Card>
              );
            })}
          </div>

          {/* Bottom Close / Return Action */}
          <div className="flex items-center justify-between border-t border-sky-400/20 pt-4 mt-6 flex-wrap gap-3">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                if (onClose) {
                  onClose();
                } else {
                  handleToggleExpand();
                }
              }}
              className="text-xs font-bold border-sky-400/40 text-sky-700 dark:text-sky-300 hover:bg-sky-500/10 gap-1.5 h-9 px-4 rounded-xl cursor-pointer"
            >
              <ChevronUp className="w-4 h-4" />
              <span>إخفاء الاختبار والعودة للمسار الأساسي</span>
            </Button>

            {answeredCount > 0 && !isAllAnswered && (
              <span className="text-xs font-mono font-bold text-muted-foreground">
                تمت الإجابة على {answeredCount} من {totalQuestions} أسئلة
              </span>
            )}
          </div>

          {/* Bottom Score Footer Banner */}
          {isAllAnswered && (
            <div className="p-5 rounded-2xl bg-gradient-to-r from-card via-card to-primary/10 border border-primary/30 flex items-center justify-between gap-4 flex-wrap shadow-xs">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-primary/15 text-primary border border-primary/30 flex items-center justify-center font-bold shadow-2xs">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <span className="text-sm font-black text-foreground block">
                    نتيجة التقييم الذاتي: {correctCount} من أصل {totalQuestions} صحيحة ({scorePercent}%)
                  </span>
                  <span className="text-xs text-muted-foreground block">
                    {scorePercent >= 70
                      ? "ممتاز! استيعابك للمفاهيم المهنية والمعايير في هذه المرحلة قوي ومتقدم جداً. 🌟"
                      : "محاولة طيبة ومفيدة! يمكنك مراجعة الشروحات وإعادة المحاولة في أي وقت لترسيخ المعرفة."}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={handleResetQuiz}
                  className="text-xs font-bold h-9 px-4 rounded-xl gap-1.5 border-border hover:bg-secondary cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>إعادة المحاولة</span>
                </Button>
                <Button
                  type="button"
                  size="sm"
                  onClick={handleToggleExpand}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold h-9 px-4 rounded-xl cursor-pointer"
                >
                  <span>طي أسئلة الاختبار</span>
                  <ChevronUp className="w-3.5 h-3.5 mr-1" />
                </Button>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default StageOptionalQuizSwitch;
