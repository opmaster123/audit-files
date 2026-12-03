// src/components/internal-audit/TraineeQuickStartGuideDialog.tsx
// Quick-start Onboarding & Learning Pathway Guide for trainees
// Explains the 3 pillars of navigating /map smoothly with zero friction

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
  Compass,
  Layers,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  BookOpen,
  Building2,
  Workflow,
  HelpCircle,
  FileText,
  Target
} from "lucide-react";

interface TraineeQuickStartGuideDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onStartStationOne: () => void;
}

export default function TraineeQuickStartGuideDialog({
  isOpen,
  onClose,
  onStartStationOne
}: TraineeQuickStartGuideDialogProps) {
  const [currentStep, setCurrentStep] = useState<number>(1);

  const totalSteps = 3;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-2xl w-[95vw] p-0 overflow-hidden rounded-3xl border border-border/80 bg-card shadow-2xl font-sans" dir="rtl">
        {/* Header */}
        <div className="bg-gradient-to-r from-card via-card to-primary/10 p-5 md:p-6 border-b border-border/80 space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary border border-primary/25">
                <Compass className="w-5 h-5 text-primary" />
              </span>
              <div>
                <DialogTitle className="text-lg md:text-xl font-black text-foreground">
                  دليل المتدرب السريع: كيف تبدأ وتتقن رحلتك؟
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  خارطة توجيهية مبسطة في 3 خطوات عملية لإزالة أي تشتت وبدء رحلة احتراف المراجعة
                </DialogDescription>
              </div>
            </div>

            <Badge variant="outline" className="text-xs font-mono font-bold px-3 py-1 bg-primary/10 text-primary border-primary/30">
              خطوة {currentStep} من {totalSteps}
            </Badge>
          </div>

          {/* Stepper Progress Indicator */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            {[1, 2, 3].map((step) => (
              <div
                key={step}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentStep >= step ? "bg-primary" : "bg-muted"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Step Content */}
        <div className="p-6 space-y-4 min-h-[300px] flex flex-col justify-between">
          {currentStep === 1 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary font-black flex items-center justify-center text-sm">
                  1
                </span>
                <h4 className="text-base sm:text-lg font-black text-foreground">
                  مسار التأهيل المهني الـ 11 (الخريطة السنوية والمؤسسية)
                </h4>
              </div>

              <p className="text-sm text-foreground/85 leading-relaxed">
                تنقسم رحلتك التعليمية إلى <strong>11 محطة رئيسية</strong> متسلسلة مهنياً تبدأ من مرحلة التأسيس الدستوري والميثاق، مروراً بالمعايير الدولية الحديثة <strong>GIAS 2024</strong> وأطر COSO، وصولاً إلى بناء مصفوفة المتابعة وبرنامج توكيد الجودة QAIP.
              </p>

              {/* Crucial Trainee Distinction Callout */}
              <div className="p-4 rounded-2xl bg-primary/[0.07] border border-primary/20 space-y-1.5">
                <div className="flex items-center gap-2 text-primary font-bold text-xs sm:text-sm">
                  <span>إضاءة هامة للمتدرب (الفرق بين الـ 11 محطة والـ 7 خطوات):</span>
                </div>
                <p className="text-xs sm:text-sm text-foreground/80 leading-relaxed">
                  • <strong>الـ 11 محطة:</strong> تغطي بناء وتشغيل وإدارة إدارة المراجعة الداخلية كنشاط مؤسسي كامل.<br />
                  • <strong>الـ 7 خطوات (داخل المحطة 9):</strong> تغطي تنفيذ مهمة تدقيق ميدانية فردية واحدة (من الإخطار إلى التقرير).
                </p>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary font-black flex items-center justify-center text-sm">
                  2
                </span>
                <h4 className="text-base sm:text-lg font-black text-foreground">
                  الأركان الخمسة لكل محطة (هيكل المذاكرة الموحد)
                </h4>
              </div>

              <p className="text-sm text-foreground/85 leading-relaxed">
                عند دخولك لأي محطة، ستجد 5 تبويبات تعليمية موحدة تصحبك من النظرية إلى التطبيق:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs sm:text-sm">
                <div className="p-3 rounded-xl bg-secondary/50 border border-border/80 flex items-start gap-2.5">
                  <BookOpen className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground font-bold">1. الشرح المعمق:</strong>
                    <span className="text-muted-foreground text-xs">الأصل النظري ومعايير GIAS والمقارنات.</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-secondary/50 border border-border/80 flex items-start gap-2.5">
                  <Target className="w-4 h-4 text-success shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground font-bold">2. خطوات التنفيذ:</strong>
                    <span className="text-muted-foreground text-xs">إجراءات عملية خطوة بخطوة لما تفعله الإدارة.</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-secondary/50 border border-border/80 flex items-start gap-2.5">
                  <FileText className="w-4 h-4 text-warning shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground font-bold">3. نماذج العمل:</strong>
                    <span className="text-muted-foreground text-xs">قوالب معتمدة قابلة للنسخ والتحميل المباشر.</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-secondary/50 border border-border/80 flex items-start gap-2.5">
                  <Building2 className="w-4 h-4 text-info shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground font-bold">4. حالة واقعية:</strong>
                    <span className="text-muted-foreground text-xs">سيناريو شركة حقيقية مع الحل النموذجي.</span>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-primary/10 border border-primary/20 flex items-start gap-2.5 sm:col-span-2">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-foreground font-bold">5. اختبار قصير (Quiz):</strong>
                    <span className="text-foreground/80 text-xs">أسئلة لقياس استيعابك وتثبيت المعلومة واكتساب نقاط الـ XP.</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4 animate-in fade-in duration-200">
              <div className="flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-primary/10 text-primary font-black flex items-center justify-center text-sm">
                  3
                </span>
                <h4 className="text-base sm:text-lg font-black text-foreground">
                  أدواتك المساندة ودفتر مسوداتك الذكي
                </h4>
              </div>

              <p className="text-sm text-foreground/85 leading-relaxed">
                أنت لست وحدك في رحلتك! سخرنا لك أقوى الأدوات الميدانية المصاحبة:
              </p>

              <div className="space-y-2 text-xs sm:text-sm">
                <div className="p-3 rounded-xl bg-secondary/50 border border-border/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div>
                      <strong className="text-foreground font-bold block">المرشد الرقابي (AI Mentor):</strong>
                      <span className="text-muted-foreground text-xs">اسأله عن أي معيار أو اطلب منه مراجعة صياغتك للملاحظات.</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-secondary/50 border border-border/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <Building2 className="w-4 h-4 text-primary" />
                    <div>
                      <strong className="text-foreground font-bold block">شركة الأمل الافتراضية (Digital Twin):</strong>
                      <span className="text-muted-foreground text-xs">بيئة ERP تفاعلية لتدقيق 16 إدارة تشغيلية وفحص المستندات الحية.</span>
                    </div>
                  </div>
                </div>

                <div className="p-3 rounded-xl bg-secondary/50 border border-border/80 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="w-4 h-4 text-success" />
                    <div>
                      <strong className="text-foreground font-bold block">دفتر مسودات المتدرب (Notebook):</strong>
                      <span className="text-muted-foreground text-xs">دون ملاحظاتك واستنتاجاتك واحفظها بضغطة زر بجهازك.</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Navigation */}
        <div className="bg-secondary/40 p-4 md:p-5 border-t border-border/80 flex items-center justify-between flex-wrap gap-2.5">
          <div className="flex items-center gap-2">
            {currentStep > 1 && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCurrentStep(currentStep - 1)}
                className="text-xs font-bold gap-1.5 h-10 px-4 rounded-xl border-border/80 hover:bg-secondary cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
                <span>السابق</span>
              </Button>
            )}

            {currentStep < totalSteps ? (
              <Button
                type="button"
                size="sm"
                onClick={() => setCurrentStep(currentStep + 1)}
                className="bg-primary text-primary-foreground hover:bg-primary/90 text-xs font-bold gap-1.5 h-10 px-5 rounded-xl cursor-pointer shadow-xs"
              >
                <span>التالي</span>
                <ArrowLeft className="w-3.5 h-3.5" />
              </Button>
            ) : (
              <Button
                type="button"
                size="sm"
                onClick={() => {
                  onClose();
                  onStartStationOne();
                }}
                className="bg-success text-success-foreground hover:bg-success/90 text-xs font-bold gap-2 h-10 px-6 rounded-xl cursor-pointer shadow-xs"
              >
                <span>ابدأ رحلتك من المحطة الأولى الآن 🚀</span>
              </Button>
            )}
          </div>

          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-xs text-muted-foreground hover:text-foreground h-10 px-3 rounded-xl cursor-pointer"
          >
            تخطي الدليل
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
