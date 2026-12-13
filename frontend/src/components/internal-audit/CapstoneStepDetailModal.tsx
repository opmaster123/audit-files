// src/components/internal-audit/CapstoneStepDetailModal.tsx
// نافذة الشرح التفصيلي لمحطات المشروع التطبيقي الـ 14
// تشرح للمتدرب ماذا سوف يفعل في كل محطة خطوة بخطوة بالمدخلات والمخرجات وأسئلة الفحص

import React from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Target,
  Clock,
  BookOpen,
  FileCheck,
  CheckCircle2,
  AlertTriangle,
  Lightbulb,
  ChevronRight,
  ChevronLeft,
  ArrowRight,
  ArrowLeft,
  Layers,
  HelpCircle,
  FileText
} from "lucide-react";
import {
  CapstoneDetailedStep,
  CAPSTONE_DETAILED_STEPS
} from "@/data/capstoneDetailedStepsData";

interface CapstoneStepDetailModalProps {
  stepNumber: number | null;
  isOpen: boolean;
  onClose: () => void;
  onSelectStep: (stepNumber: number) => void;
}

export const CapstoneStepDetailModal: React.FC<CapstoneStepDetailModalProps> = ({
  stepNumber,
  isOpen,
  onClose,
  onSelectStep
}) => {
  if (stepNumber === null) return null;

  const currentStep = CAPSTONE_DETAILED_STEPS.find(s => s.number === stepNumber);
  if (!currentStep) return null;

  const hasPrev = stepNumber > 1;
  const hasNext = stepNumber < CAPSTONE_DETAILED_STEPS.length;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto text-right font-sans p-0 rounded-3xl border border-blue-500/30 shadow-2xl dir-rtl">
        {/* Top Header Banner */}
        <div className="p-5 sm:p-6 bg-gradient-to-r from-blue-600/15 via-blue-500/10 to-card border-b border-border/80 space-y-3">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge className="bg-blue-600 hover:bg-blue-700 text-white font-black text-xs px-3 py-1 shadow-xs">
                محطة المشروع التطبيقي #{currentStep.number} من {CAPSTONE_DETAILED_STEPS.length}
              </Badge>
              <Badge variant="outline" className="border-blue-400/40 text-blue-700 dark:text-blue-300 bg-blue-500/10 text-xs font-bold">
                {currentStep.category}
              </Badge>
              <Badge variant="secondary" className="text-xs font-mono flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-muted-foreground" />
                <span>المدة التقديرية: {currentStep.estimatedDuration}</span>
              </Badge>
            </div>

            <span className="text-xs font-mono text-muted-foreground font-semibold">
              {currentStep.iiaStandardReference}
            </span>
          </div>

          <DialogTitle className="text-xl sm:text-2xl font-black text-foreground leading-snug">
            {currentStep.title}
          </DialogTitle>
          <DialogDescription className="text-xs sm:text-sm text-foreground/80 leading-relaxed font-medium">
            {currentStep.phaseName} • {currentStep.desc}
          </DialogDescription>
        </div>

        {/* Modal Body */}
        <div className="p-5 sm:p-6 space-y-6">
          {/* Section 1: What exactly will the trainee do? */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 pb-1 border-b border-border/70">
              <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center font-black shadow-xs">
                <Target className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-foreground">
                  ماذا ستفعل بالضبط في هذه المحطة؟ (مهامك الميدانية خطوة بخطوة)
                </h3>
                <p className="text-xs text-muted-foreground">
                  المسار التنفيذي الإجرائي الذي يطبقه مراجع الـ Big 4 في هذه الخطوة
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              {currentStep.actionSteps.map(action => (
                <div
                  key={action.stepNumber}
                  className="p-3.5 rounded-2xl bg-card border border-border/80 hover:border-blue-500/40 transition-all space-y-2 shadow-2xs"
                >
                  <div className="flex items-start gap-2.5">
                    <span className="w-6 h-6 rounded-lg bg-blue-600/10 text-blue-700 dark:text-blue-300 text-xs font-black flex items-center justify-center shrink-0 border border-blue-500/20 mt-0.5">
                      {action.stepNumber}
                    </span>
                    <div className="space-y-1 flex-1">
                      <h4 className="font-black text-xs sm:text-sm text-foreground">
                        {action.stepTitle}
                      </h4>
                      <p className="text-xs sm:text-sm text-foreground/85 leading-relaxed font-medium">
                        {action.actionDetail}
                      </p>
                    </div>
                  </div>

                  <div className="mr-8 p-2.5 rounded-xl bg-blue-50/60 dark:bg-blue-950/20 border border-blue-200/60 dark:border-blue-800/40 text-xs text-blue-900 dark:text-blue-200 font-medium flex items-start gap-2">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                    <span><strong>كيف تنفذها ميدانياً: </strong>{action.practicalHowTo}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section 2: Required Inputs & Documents */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 pb-1 border-b border-border/70">
              <div className="w-8 h-8 rounded-xl bg-teal-600 text-white flex items-center justify-center font-black shadow-xs">
                <FileCheck className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-foreground">
                  المدخلات والمستندات المطلوبة من الإدارة (Checklist)
                </h3>
                <p className="text-xs text-muted-foreground">
                  ما الذي تطلبه من الإدارة الخاضعة للمراجعة قبل وأثناء العمل في هذه المحطة
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              {currentStep.requiredInputs.map((input, idx) => (
                <div
                  key={idx}
                  className="p-2.5 rounded-xl bg-secondary/40 border border-border/80 flex items-start gap-2 text-xs sm:text-sm text-foreground/90 font-medium"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{input}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Key Questions & What Could Go Wrong */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 pb-1 border-b border-border/70">
              <div className="w-8 h-8 rounded-xl bg-amber-600 text-white flex items-center justify-center font-black shadow-xs">
                <AlertTriangle className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-foreground">
                  أهم الأسئلة الرقابية ومخاطر 'ما الذي يمكن أن يسوء؟' (WCGW)
                </h3>
                <p className="text-xs text-muted-foreground">
                  الثغرات ونقاط القصور الكامنة التي تبحث عنها كعين خبيرة في الميدان
                </p>
              </div>
            </div>

            <div className="space-y-2.5 pt-1">
              {currentStep.keyQuestionsAndRisks.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3.5 rounded-2xl bg-amber-500/5 border border-amber-500/25 space-y-1.5"
                >
                  <div className="flex items-start gap-2 text-xs sm:text-sm font-black text-foreground">
                    <HelpCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <span>السؤال الرقابي: {item.question}</span>
                  </div>
                  <p className="mr-6 text-xs text-muted-foreground leading-relaxed">
                    <strong className="text-destructive font-bold">سيناريو الخطر والكارثة المحتملة: </strong>
                    {item.riskScenario}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Section 4: Approved Deliverable & Workpaper Structure */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 pb-1 border-b border-border/70">
              <div className="w-8 h-8 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black shadow-xs">
                <BookOpen className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-black text-foreground">
                  المخرج المهني المعتمد وشكل ورقة العمل (Workpaper Deliverable)
                </h3>
                <p className="text-xs text-muted-foreground">
                  الوثيقة المعتمدة التي تسلمها في ملف المراجعة المتكامل في ختام هذه المحطة
                </p>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-card border border-indigo-500/20 space-y-3">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-black text-xs sm:text-sm text-foreground flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-indigo-600" />
                  <span>اسم المخرج: {currentStep.deliverableDetails.name}</span>
                </span>
                <Badge variant="outline" className="text-[11px] font-mono text-indigo-700 dark:text-indigo-300 border-indigo-400/40 bg-indigo-50/50 dark:bg-indigo-950/20">
                  {currentStep.deliverableDetails.format}
                </Badge>
              </div>

              <div className="space-y-1.5">
                <span className="text-xs font-bold text-muted-foreground block">الأقسام الرئيسية في ورقة العمل:</span>
                <div className="flex items-center gap-1.5 flex-wrap">
                  {currentStep.deliverableDetails.keySections.map((sec, i) => (
                    <Badge key={i} variant="secondary" className="text-[11px] font-medium">
                      {sec}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="space-y-1 pt-1">
                <span className="text-xs font-bold text-muted-foreground block">نموذج حي من نص ورقة العمل:</span>
                <div className="p-3 rounded-xl bg-muted/60 border border-border/80 text-xs font-mono text-foreground leading-relaxed whitespace-pre-wrap">
                  {currentStep.deliverableDetails.sampleSnippet}
                </div>
              </div>
            </div>
          </div>

          {/* Section 5: Senior Partner Golden Rule */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-amber-500/15 via-amber-500/5 to-card border border-amber-500/30 flex items-start gap-3 shadow-xs">
            <div className="p-2 rounded-xl bg-amber-500 text-white shrink-0 mt-0.5 shadow-xs">
            </div>
            <div className="space-y-1">
              <h4 className="font-black text-xs sm:text-sm text-amber-900 dark:text-amber-200">
                إضاءة وتوجيه مهني للمحطة:
              </h4>
              <p className="text-xs sm:text-sm text-foreground/90 font-medium leading-relaxed">
                {currentStep.expertTip}
              </p>
            </div>
          </div>
        </div>

        {/* Modal Footer with Previous / Next Navigation */}
        <div className="p-4 sm:p-5 bg-card border-t border-border/80 flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            {hasPrev && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => onSelectStep(stepNumber - 1)}
                className="gap-1.5 text-xs font-black cursor-pointer border-border hover:bg-secondary"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>المحطة السابقة (#{stepNumber - 1})</span>
              </Button>
            )}

            {hasNext && (
              <Button
                type="button"
                size="sm"
                onClick={() => onSelectStep(stepNumber + 1)}
                className="gap-1.5 text-xs font-black cursor-pointer bg-blue-600 hover:bg-blue-700 text-white shadow-xs"
              >
                <span>المحطة التالية (#{stepNumber + 1})</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Button>
            )}
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            className="text-xs font-bold px-4 cursor-pointer"
          >
            إغلاق
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default CapstoneStepDetailModal;
