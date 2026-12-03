// src/components/internal-audit/GovernanceHealthCheckModal.tsx
// 1-Minute Governance & Risk Immunity Health-Check (مقياس الحصانة الرقابية الرقمي الفوري)

import React, { useState } from "react";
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
  Zap,
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  CalendarCheck,
  MessageCircle,
  RotateCcw,
  ArrowLeft,
  Activity
} from "lucide-react";
import { cn } from "@/lib/utils";

interface GovernanceHealthCheckModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectService?: (serviceTitle: string) => void;
}

interface QuestionItem {
  id: number;
  text: string;
  category: string;
  weight: number;
  recommendedService: string;
}

const QUESTIONS: QuestionItem[] = [
  {
    id: 1,
    text: "هل تمتلك منشأتكم لائحة تفويض صلاحيات مالية وإدارية (DOA) معتمدة من مجلس الإدارة ومحدثة خلال آخر 12 شهراً؟",
    category: "الحوكمة والصلاحيات",
    weight: 20,
    recommendedService: "حوكمة مجلس الإدارة واللجان ومصفوفة تفويض الصلاحيات (DOA)"
  },
  {
    id: 2,
    text: "هل لديكم سجل مخاطر مؤسسي (ERM) محدث يحدد المخاطر الحرجة ومسؤولي الضوابط وإجراءات التحوط؟",
    category: "إدارة المخاطر",
    weight: 20,
    recommendedService: "تأسيس وتفعيل منظومة إدارة المخاطر المؤسسية (ERM) والشهية للمخاطر"
  },
  {
    id: 3,
    text: "هل يتم فحص دوري أو آلي لكشوف الموردين والمشتريات والمستودعات لمنع تضارب المصالح وشبهات الاحتيال؟",
    category: "مكافحة الاحتيال",
    weight: 20,
    recommendedService: "مكافحة الاحتيال والفساد وقنوات الإبلاغ السري والتحقيقات الجنائية"
  },
  {
    id: 4,
    text: "هل يتبع نشاط المراجعة الداخلية وظيفياً للجنة المراجعة مباشرة ويتمتع بحصانة واستقلالية تامة؟",
    category: "المراجعة الداخلية",
    weight: 20,
    recommendedService: "تأسيس وتطوير المراجعة الداخلية والتنفيذ المشترك وضمان الجودة (Setup, Co-Sourcing & QAIP)"
  },
  {
    id: 5,
    text: "هل تتوفر لدى شركتكم قناة بلاغات سرية ومحمية (Whistleblowing) لتلقي بلاغات التجاوزات؟",
    category: "الامتثال والنزاهة",
    weight: 20,
    recommendedService: "برنامج الالتزام والامتثال التنظيمي وفحص الفجوات النظامية وتراخيص الأعمال"
  }
];

export default function GovernanceHealthCheckModal({
  isOpen,
  onClose,
  onSelectService
}: GovernanceHealthCheckModalProps) {
  // Answers: null (unanswered), "yes", "partial", "no"
  const [answers, setAnswers] = useState<Record<number, "yes" | "partial" | "no">>({});

  const answeredCount = Object.keys(answers).length;
  const isComplete = answeredCount === QUESTIONS.length;

  // Calculate Risk Exposure Score (0 = No Risk, 100 = Severe Risk)
  const riskScore = Object.entries(answers).reduce((acc, [qId, ans]) => {
    const q = QUESTIONS.find((item) => item.id === Number(qId));
    if (!q) return acc;
    if (ans === "no") return acc + q.weight;
    if (ans === "partial") return acc + q.weight * 0.5;
    return acc; // "yes" = 0 risk added
  }, 0);

  const getRiskStatus = (score: number) => {
    if (score >= 60) {
      return {
        label: "تعرض عالي للمخاطر الرقابية (حرج)",
        color: "text-destructive",
        badgeBg: "bg-destructive/15 text-destructive border-destructive/30",
        advice: "تواجه المنشأة فجوات رقابية تستدعي تدخلاً عاجلاً لإعادة ضبط الصلاحيات وحماية أصول المنشأة من المساءلة أو الهدر."
      };
    }
    if (score >= 30) {
      return {
        label: "تعرض متوسط للمخاطر (بحاجة لتحصين)",
        color: "text-amber-500",
        badgeBg: "bg-amber-500/15 text-amber-600 dark:text-amber-300 border-amber-400/30",
        advice: "المنشأة تمتلك بعض الضوابط لكنها بحاجة لمواءمة مع المعايير الدولية وسد فجوات الاستقلالية والتوثيق."
      };
    }
    return {
      label: "حصانة رقابية ممتازة (منخفض المخاطر)",
      color: "text-emerald-500",
      badgeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border-emerald-400/30",
      advice: "منشأتكم تتمتع بأسس رقابية جيدة، ونوصي باستبقاء دوري لمراقبة التهديدات المستجدة وتوكيد الجودة."
    };
  };

  const status = getRiskStatus(riskScore);

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-3xl max-h-[92vh] overflow-y-auto p-0 rounded-3xl border border-border/80 bg-card shadow-2xl font-sans text-right"
        dir="rtl"
      >
        {/* Header */}
        <DialogHeader className="p-5 sm:p-6 pb-4 border-b border-border/70 bg-gradient-to-r from-card via-card to-destructive/[0.06] text-right space-y-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-destructive/15 border border-destructive/30 text-destructive flex items-center justify-center shadow-2xs shrink-0">
              <Zap className="w-5 h-5 text-destructive" />
            </div>
            <div>
              <DialogTitle className="text-lg sm:text-xl font-black text-foreground">
                مقياس الحصانة الرقابية الرقمي الفوري (1-Minute Health-Check)
              </DialogTitle>
              <DialogDescription className="text-xs text-muted-foreground mt-0.5">
                أجب عن 5 أسئلة استراتيجية سريعة لحساب درجة تعرض شركتك للمخاطر الرقابية والاحتيال
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="p-5 sm:p-7 space-y-6">
          {/* Diagnostic Questions List */}
          <div className="space-y-3.5">
            {QUESTIONS.map((q, idx) => {
              const currentAns = answers[q.id];
              return (
                <div
                  key={q.id}
                  className="p-4 rounded-2xl bg-secondary/30 border border-border/80 space-y-3 text-right"
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-xs sm:text-sm font-black text-foreground leading-snug">
                      {idx + 1}. {q.text}
                    </span>
                    <Badge variant="outline" className="text-[10px] shrink-0 border-border">
                      {q.category}
                    </Badge>
                  </div>

                  {/* 3 Quick Choice Buttons */}
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: "yes" }))}
                      className={cn(
                        "py-2 px-3 rounded-xl border font-bold transition-all cursor-pointer text-center",
                        currentAns === "yes"
                          ? "bg-emerald-500 text-white border-emerald-500 shadow-2xs"
                          : "bg-card text-foreground border-border/80 hover:bg-secondary"
                      )}
                    >
                      ✓ نعم ومطبق بفعالية
                    </button>

                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: "partial" }))}
                      className={cn(
                        "py-2 px-3 rounded-xl border font-bold transition-all cursor-pointer text-center",
                        currentAns === "partial"
                          ? "bg-amber-500 text-slate-950 border-amber-500 font-black shadow-2xs"
                          : "bg-card text-foreground border-border/80 hover:bg-secondary"
                      )}
                    >
                      ~ جزئياً أو غير محدث
                    </button>

                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: "no" }))}
                      className={cn(
                        "py-2 px-3 rounded-xl border font-bold transition-all cursor-pointer text-center",
                        currentAns === "no"
                          ? "bg-destructive text-white border-destructive shadow-2xs font-black"
                          : "bg-card text-foreground border-border/80 hover:bg-secondary"
                      )}
                    >
                      ✕ غير متوفر أو غير مفعل
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Live Risk Meter Result (Appears when completed) */}
          {isComplete && (
            <div className="p-5 rounded-2xl bg-gradient-to-br from-card via-card to-primary/[0.04] border-2 border-primary/30 space-y-4 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex items-center justify-between gap-2 flex-wrap border-b border-border/70 pb-3">
                <div className="flex items-center gap-2">
                  <Activity className="w-5 h-5 text-primary" />
                  <span className="text-sm font-black text-foreground">
                    نتيجة فحص الحصانة الرقابية والمساءلة:
                  </span>
                </div>
                <Badge variant="outline" className={cn("text-xs font-black px-3 py-1", status.badgeBg)}>
                  {status.label}
                </Badge>
              </div>

              {/* Progress Bar Gauge */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>مؤشر التعرض للمخاطر المؤسسية:</span>
                  <span className={cn("text-base font-black font-mono", status.color)}>
                    {riskScore}%
                  </span>
                </div>
                <div className="w-full h-3 rounded-full bg-secondary overflow-hidden border border-border/70">
                  <div
                    className={cn(
                      "h-full transition-all duration-500 rounded-full",
                      riskScore >= 60 ? "bg-destructive" : riskScore >= 30 ? "bg-amber-500" : "bg-emerald-500"
                    )}
                    style={{ width: `${riskScore}%` }}
                  />
                </div>
              </div>

              <p className="text-xs sm:text-sm text-foreground/90 font-medium leading-relaxed bg-muted/40 p-3.5 rounded-xl border border-border/60">
                {status.advice}
              </p>

              {/* Recommended Services for Detected Gaps */}
              <div className="space-y-2 pt-1">
                <span className="text-xs font-black text-primary block">
                  الخدمات الاستشارية الموصى بها لسد الفجوات المكتشفة فوراً:
                </span>
                <div className="space-y-2">
                  {QUESTIONS.filter((q) => answers[q.id] === "no" || answers[q.id] === "partial").map((q) => (
                    <div
                      key={q.id}
                      className="p-3 rounded-xl bg-card border border-border/80 flex items-center justify-between gap-3 flex-wrap"
                    >
                      <div className="space-y-0.5">
                        <span className="text-xs font-black text-foreground block">{q.recommendedService}</span>
                        <span className="text-[11px] text-muted-foreground block">لمعالجة: {q.category}</span>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => {
                          onClose();
                          if (onSelectService) onSelectService(q.recommendedService);
                        }}
                        className="bg-primary text-primary-foreground font-black text-xs h-8 px-3 rounded-lg gap-1.5 cursor-pointer"
                      >
                        <span>حجز استشارة فورية</span>
                        <ArrowLeft className="w-3 h-3" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Action CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-border/70">
            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={handleReset}
                className="text-xs font-bold text-muted-foreground hover:text-foreground gap-1.5"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>إعادة تعيين الأسئلة</span>
              </Button>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={onClose}
                className="text-xs font-bold h-10 px-4 rounded-xl cursor-pointer"
              >
                إغلاق
              </Button>

              <a
                href={`https://wa.me/201208550139?text=${encodeURIComponent(
                  `السلام عليكم، قمت بإجراء فحص الحصانة الرقابية عبر المنصة وكانت نسبة المخاطر (${riskScore}%)، وأرغب في استشارة تشخيصية لمعالجة الفجوات.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-xl border border-success/40 bg-success/10 hover:bg-success/20 text-success font-bold text-xs cursor-pointer shadow-2xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>مشاركة النتيجة مع المستشار واتساب</span>
              </a>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

