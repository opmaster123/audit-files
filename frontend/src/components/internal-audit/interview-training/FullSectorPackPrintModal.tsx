// src/components/internal-audit/interview-training/FullSectorPackPrintModal.tsx
import React, { useEffect, useState } from "react";
import {
  Award,
  BrainCircuit,
  CheckSquare,
  FileText,
  Printer,
  Scale,
  ShieldCheck,
  Square,
  Workflow,
  X,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  SectorAuditGuide,
  resolveEffectiveFamousRisks,
  resolveEffectivePlaybook,
} from "@/data/interviewTraining";
import {
  FullSectorPackOptions,
  printFullSectorPack,
} from "./sectorPrintExporter";

interface FullSectorPackPrintModalProps {
  open: boolean;
  onClose: () => void;
  activeSector: SectorAuditGuide;
  activeSubSectorId?: string | null;
}

const DEFAULT_OPTIONS: FullSectorPackOptions = {
  includeOps: true,
  includeRisks: true,
  includeFraud: true,
  includeQuestions: true,
  includeAchievements: true,
};

export default function FullSectorPackPrintModal({
  open,
  onClose,
  activeSector,
  activeSubSectorId,
}: FullSectorPackPrintModalProps) {
  const [options, setOptions] = useState<FullSectorPackOptions>(DEFAULT_OPTIONS);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const playbook = resolveEffectivePlaybook(activeSector.id, activeSubSectorId);
  const famousRisks = resolveEffectiveFamousRisks(activeSector.id, activeSubSectorId);
  const totalFamousRisks =
    famousRisks.strategic.length +
    famousRisks.operational.length +
    famousRisks.financial.length;

  const items: {
    key: keyof FullSectorPackOptions;
    label: string;
    detail: string;
    icon: React.ElementType;
  }[] = [
    {
      key: "includeOps",
      label: "1. دليل التشغيل والإدارات والدورات",
      detail: "نموذج العمل، خريطة الدورة، الإدارات الست، والدورات التشغيلية",
      icon: Workflow,
    },
    {
      key: "includeRisks",
      label: "2. المخاطر والضوابط واختبارات المراجعة",
      detail: `${totalFamousRisks} خطراً مصنّفاً (استراتيجية/تشغيلية/مالية) + الضوابط + الاختبارات + سجل المخاطر`,
      icon: ShieldCheck,
    },
    {
      key: "includeFraud",
      label: "3. حالات الاحتيال وكشف التلاعب",
      detail: `${activeSector.fraudRisksMatrix.length} سيناريوهات احتيال + الأدلة + الاختبارات الميدانية`,
      icon: Scale,
    },
    {
      key: "includeQuestions",
      label: "4. بنك الأسئلة التخصصية للقطاع",
      detail: `${playbook.questions.length} سؤالاً وإجابة احترافية عبر 8 محاور متخصصة`,
      icon: BrainCircuit,
    },
    {
      key: "includeAchievements",
      label: "5. الإنجازات المهنية الموثّقة",
      detail: "10 حالات إنجاز كاملة موزعة على 5 محاور احترافية + الأدلة وأسئلة المتابعة",
      icon: Award,
    },
  ];

  const selectedCount = Object.values(options).filter(Boolean).length;
  const allSelected = selectedCount === items.length;

  const toggleOption = (key: keyof FullSectorPackOptions) => {
    setOptions((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const handleToggleAll = () => {
    setOptions({
      includeOps: !allSelected,
      includeRisks: !allSelected,
      includeFraud: !allSelected,
      includeQuestions: !allSelected,
      includeAchievements: !allSelected,
    });
  };

  const handlePrint = () => {
    if (selectedCount === 0) return;
    printFullSectorPack(activeSector, activeSubSectorId, options);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4 animate-in fade-in duration-150"
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label="طباعة حقيبة القطاع الكاملة PDF"
      onClick={onClose}
    >
      <Card
        className="w-full max-w-xl rounded-3xl border border-primary/25 bg-card p-5 sm:p-6 shadow-2xl space-y-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3 border-b border-border pb-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <FileText className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-base sm:text-lg font-black text-foreground">
                طباعة / حفظ حقيبة القطاع الكاملة (PDF)
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground">
                القطاع المختار: <strong className="text-primary">{activeSector.title}</strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق النافذة"
            className="w-8 h-8 rounded-lg hover:bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 text-xs sm:text-sm">
          <span className="font-bold text-foreground/85">
            اختر الأركان المراد تضمينها في ملف الطباعة ({selectedCount} من {items.length}):
          </span>
          <button
            type="button"
            onClick={handleToggleAll}
            className="font-black text-primary hover:underline cursor-pointer"
          >
            {allSelected ? "إلغاء تحديد الكل" : "تحديد الكل"}
          </button>
        </div>

        <div className="space-y-2.5 max-h-[52vh] overflow-y-auto pl-0.5">
          {items.map((item) => {
            const Icon = item.icon;
            const checked = options[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => toggleOption(item.key)}
                className={cn(
                  "w-full text-right p-3.5 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer",
                  checked
                    ? "bg-accent/55 border-primary/35 shadow-2xs"
                    : "bg-secondary/35 border-border hover:bg-secondary/60 opacity-75"
                )}
              >
                <span className="mt-0.5 text-primary shrink-0">
                  {checked ? (
                    <CheckSquare className="w-5 h-5" />
                  ) : (
                    <Square className="w-5 h-5 text-muted-foreground" />
                  )}
                </span>
                <div className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-primary" />
                </div>
                <div className="space-y-0.5 min-w-0 flex-1">
                  <div className="text-sm font-black text-foreground">{item.label}</div>
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    {item.detail}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2 border-t border-border">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            className="h-10 px-4 rounded-xl text-sm font-bold cursor-pointer"
          >
            إلغاء
          </Button>
          <Button
            type="button"
            disabled={selectedCount === 0}
            onClick={handlePrint}
            className="h-10 px-5 rounded-xl text-sm font-black gap-2 bg-primary hover:bg-primary/90 text-primary-foreground cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>طباعة / حفظ الحقيبة PDF</span>
          </Button>
        </div>
      </Card>
    </div>
  );
}
