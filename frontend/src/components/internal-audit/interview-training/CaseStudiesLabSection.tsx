// src/components/internal-audit/interview-training/CaseStudiesLabSection.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Eye,
  EyeOff,
  FileSearch,
  FlaskConical,
  HelpCircle,
  Lightbulb,
  ShieldAlert,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  CORE_CASE_STUDIES,
  CaseStudyItem,
  SectorAuditGuide,
  SectorId,
  getSectorContextForCoreCase,
} from "@/data/interviewTraining";

interface CaseStudiesLabSectionProps {
  activeSector: SectorAuditGuide;
  practiceMode?: boolean;
  masteredIds: Record<string, boolean>;
  onToggleMastered: (id: string) => void;
  externalSelectedCaseId?: string | null;
  onOpenSectorGuide?: (sectorId: SectorId) => void;
}

export default function CaseStudiesLabSection({
  activeSector,
  practiceMode: _practiceMode,
  masteredIds,
  onToggleMastered,
  externalSelectedCaseId,
  onOpenSectorGuide,
}: CaseStudiesLabSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<"all" | "sector" | "core">("all");

  // الحالات الخاصة بالقطاع المختار فقط: الحالة القطاعية المتخصصة أولاً + الحالات السبع الأساسية مكيّفة للقطاع
  const sectorScopedCases: CaseStudyItem[] = useMemo(() => {
    const specializedCase: CaseStudyItem = {
      ...activeSector.integratedCaseStudy,
      category: "sector",
      sectorId: activeSector.id,
      caseNumber: 1,
    };
    return [specializedCase, ...CORE_CASE_STUDIES];
  }, [activeSector]);

  const [selectedCaseId, setSelectedCaseId] = useState<string>(
    externalSelectedCaseId || sectorScopedCases[0].id
  );
  const [revealedSolution, setRevealedSolution] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (externalSelectedCaseId && sectorScopedCases.some((c) => c.id === externalSelectedCaseId)) {
      setSelectedCaseId(externalSelectedCaseId);
      setCategoryFilter("all");
    } else if (!sectorScopedCases.some((c) => c.id === selectedCaseId)) {
      setSelectedCaseId(sectorScopedCases[0].id);
    }
  }, [externalSelectedCaseId, sectorScopedCases, selectedCaseId]);

  const visibleCases = useMemo(() => {
    if (categoryFilter === "sector") {
      return sectorScopedCases.filter((c) => c.category === "sector");
    }
    if (categoryFilter === "core") {
      return sectorScopedCases.filter((c) => c.category === "core");
    }
    return sectorScopedCases;
  }, [categoryFilter, sectorScopedCases]);

  const activeCase = useMemo(() => {
    return visibleCases.find((c) => c.id === selectedCaseId) || visibleCases[0] || sectorScopedCases[0];
  }, [visibleCases, selectedCaseId, sectorScopedCases]);

  const isSolutionVisible = Boolean(revealedSolution[activeCase.id]);
  const isMastered = Boolean(masteredIds[activeCase.id]);

  const sectorContextNote =
    activeCase.category === "core"
      ? getSectorContextForCoreCase(activeCase.caseNumber, activeSector)
      : null;

  return (
    <div className="space-y-5" dir="rtl">
      <Card className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] p-5 sm:p-6 shadow-sm before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-start gap-3.5 min-w-0 flex-1">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0 mt-0.5">
              <FlaskConical className="w-5 h-5" />
            </div>
            <div className="space-y-2 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-primary/10 text-primary border border-primary/25 font-black text-sm px-3 py-1 hover:bg-primary/15">
                  القسم الحادي عشر
                </Badge>
                <Badge
                  variant="outline"
                  className="text-sm font-bold px-3 py-1 border-info/30 bg-info/10 text-foreground"
                >
                  مُخصّص لـ: {activeSector.title} ({sectorScopedCases.length} حالات عملية)
                </Badge>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-foreground">
                مختبر الحالات العملية ودراسات الحالة في {activeSector.title}
              </h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-[1.8]">
                يضم المختبر الحالة القطاعية المتخصصة لـ {activeSector.title} متبوعةً بالحالات الجوهرية السبع مع تكييف تطبيق كل حالة في بيئة هذا القطاع.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {(
              [
                { id: "all", label: `الكل (${sectorScopedCases.length})` },
                { id: "sector", label: "حالة القطاع المختار (1)" },
                { id: "core", label: `الحالات الجوهرية (${CORE_CASE_STUDIES.length})` },
              ] as const
            ).map((tab) => (
              <Button
                key={tab.id}
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setCategoryFilter(tab.id)}
                className={cn(
                  "text-sm font-bold px-3 py-1",
                  categoryFilter === tab.id
                    ? "bg-primary text-primary-foreground border-primary font-black hover:bg-primary/90 hover:text-primary-foreground"
                    : "bg-card hover:bg-accent/50 text-foreground border-border"
                )}
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* قائمة اختيار الحالة */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {visibleCases.map((cs, idx) => {
          const isSelected = cs.id === activeCase.id;
          const done = Boolean(masteredIds[cs.id]);
          const isSectorSpecific = cs.category === "sector";
          return (
            <button
              key={cs.id}
              type="button"
              onClick={() => setSelectedCaseId(cs.id)}
              className={cn(
                "p-3.5 rounded-xl border text-right transition-all cursor-pointer flex items-start justify-between gap-2.5",
                isSelected
                  ? "bg-accent/50 border-2 border-primary/40 text-foreground shadow-xs"
                  : done
                  ? "bg-success/10 border-primary/25 text-foreground hover:border-primary/40"
                  : "bg-card border-border text-foreground hover:border-primary/30 hover:bg-accent/30"
              )}
            >
              <div className="space-y-1">
                <div className="flex items-center gap-1.5 flex-wrap">
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
                  )}
                  <span
                    className={cn(
                      "text-sm font-bold",
                      isSelected ? "text-primary font-black" : isSectorSpecific ? "text-warning" : "text-primary"
                    )}
                  >
                    {isSectorSpecific
                      ? `الحالة المتخصصة لـ ${activeSector.title}`
                      : `حالة أساسية #${cs.caseNumber} (${idx + 1})`}
                  </span>
                </div>
                <span className="text-sm sm:text-base font-black block leading-snug text-foreground">
                  {cs.title}
                </span>
              </div>
              {done && (
                <CheckCircle2 className="w-4 h-4 shrink-0 mt-1 text-primary" />
              )}
            </button>
          );
        })}
      </div>

      {/* عرض الحالة المختارة بكل عناصرها الـ 10 */}
      <Card className="p-5 sm:p-6 rounded-2xl border border-border bg-card shadow-2xs space-y-5">
        <div className="flex items-start justify-between flex-wrap gap-3 border-b border-border pb-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2.5 flex-wrap">
              <FlaskConical className="w-5 h-5 text-primary shrink-0" />
              <h4 className="text-base sm:text-lg font-black text-foreground">{activeCase.title}</h4>
              <Badge
                variant="outline"
                className={cn(
                  "text-sm font-bold px-3 py-1 gap-1.5",
                  activeCase.category === "sector"
                    ? "bg-warning/10 border-warning/30 text-foreground"
                    : "bg-info/10 border-info/30 text-foreground"
                )}
              >
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
                <span>
                  {activeCase.category === "sector"
                    ? `الحالة المتخصصة لـ ${activeSector.title}`
                    : `تطبيق: ${activeSector.title}`}
                </span>
              </Badge>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            {onOpenSectorGuide && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => onOpenSectorGuide(activeSector.id)}
                className="text-sm font-bold px-3 py-1 gap-1.5 bg-info/10 hover:bg-info/20 border-info/30 text-foreground"
              >
                <Building2 className="w-4 h-4 text-info" />
                <span>دليل تشغيل ومخاطر {activeSector.title}</span>
                <ArrowLeft className="w-4 h-4" />
              </Button>
            )}
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => onToggleMastered(activeCase.id)}
              className={cn(
                "text-sm font-bold px-3 py-1 gap-1.5",
                isMastered && "bg-success/10 hover:bg-primary/15 text-foreground border-primary/25"
              )}
            >
              <CheckCircle2 className={cn("w-4 h-4", isMastered ? "text-primary" : "text-muted-foreground")} />
              <span>{isMastered ? "تم إتمام الحالة" : "تحديد الحالة كمكتملة"}</span>
            </Button>
          </div>
        </div>

        {/* سياق التطبيق في القطاع المختار للحالات الجوهرية */}
        {sectorContextNote && (
          <div className="p-4 rounded-xl bg-info/10 border border-info/30 flex items-start gap-2.5 text-sm sm:text-base text-foreground/90 leading-[1.8]">
            <Building2 className="w-4 h-4 text-info shrink-0 mt-1" />
            <div>
              <span className="font-black text-foreground">
                كيف تقع هذه الحالة وتُفحص في {activeSector.title}:{" "}
              </span>
              <span>{sectorContextNote}</span>
            </div>
          </div>
        )}

        {/* العناصر 1 - 4 */}
        <div className="space-y-4 text-sm sm:text-base leading-[1.8]">
          <div className="p-4 rounded-xl bg-secondary/50 border border-border space-y-1.5">
            <span className="font-black text-foreground block">1. وصف الحالة:</span>
            <p className="text-foreground/85 leading-[1.8]">{activeCase.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-xl bg-card border border-border space-y-2">
              <span className="font-black text-foreground block">2. المعلومات المتاحة:</span>
              <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                {activeCase.availableInfo.map((info, i) => (
                  <li key={i}>{info}</li>
                ))}
              </ul>
            </div>
            <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 space-y-2">
              <span className="font-black text-destructive flex items-center gap-1.5">
                <ShieldAlert className="w-4 h-4 text-destructive" />
                <span>3. المخاطر المحتملة:</span>
              </span>
              <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/90 leading-[1.8]">
                {activeCase.potentialRisks.map((r, i) => (
                  <li key={i}>{r}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-warning/10 border border-warning/30 space-y-2">
            <span className="font-black text-foreground flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-warning" />
              <span>4. أسئلة المقابلة المطروحة على المرشح:</span>
            </span>
            <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/90 font-semibold leading-[1.8]">
              {activeCase.interviewQuestions.map((q, i) => (
                <li key={i}>{q}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* أزرار التفاعل: اختبار نفسي أولاً + كشف الحل النموذجي */}
        <div className="pt-1 print:hidden">
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() =>
              setRevealedSolution((p) => ({ ...p, [activeCase.id]: !p[activeCase.id] }))
            }
            className={cn(
              "h-8 px-3 rounded-lg text-xs sm:text-sm font-black gap-1.5",
              isSolutionVisible
                ? "bg-secondary hover:bg-secondary/80 text-foreground border-border"
                : "bg-primary hover:bg-primary/90 text-primary-foreground border-primary"
            )}
          >
            {isSolutionVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>
              {isSolutionVisible ? "إخفاء الإجابة" : "عرض الإجابة"}
            </span>
          </Button>
        </div>

        {/* العناصر 5 - 10 */}
        <div
          className={cn(
            "space-y-4 text-sm sm:text-base leading-[1.8] animate-in fade-in duration-200",
            !isSolutionVisible && "hidden print:block"
          )}
        >
          <div className="p-4 sm:p-5 rounded-xl bg-success/10 border border-primary/25 space-y-2">
            <span className="font-black text-primary flex items-center gap-1.5">
              <Lightbulb className="w-4 h-4 text-primary" />
              <span>5. الإجابة النموذجية:</span>
            </span>
            <p className="text-foreground/90 leading-[1.8]">{activeCase.modelAnswer}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="p-4 rounded-xl bg-card border border-border space-y-2">
              <span className="font-black text-foreground flex items-center gap-1.5">
                <ClipboardCheck className="w-4 h-4 text-primary" />
                <span>6. إجراءات المراجعة التنفيذية:</span>
              </span>
              <ol className="list-decimal pr-5 space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                {activeCase.auditProcedures.map((proc, i) => (
                  <li key={i}>{proc}</li>
                ))}
              </ol>
            </div>

            <div className="p-4 rounded-xl bg-card border border-border space-y-2">
              <span className="font-black text-foreground flex items-center gap-1.5">
                <FileSearch className="w-4 h-4 text-info" />
                <span>7. الأدلة والمستندات المطلوبة:</span>
              </span>
              <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                {activeCase.requiredEvidence.map((ev, i) => (
                  <li key={i}>{ev}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-info/10 border border-info/30 space-y-1.5">
            <span className="font-black text-foreground block">8. النتيجة المتوقعة:</span>
            <p className="text-sm sm:text-base text-foreground/90 leading-[1.8]">
              {activeCase.expectedOutcome}
            </p>
          </div>

          {/* 9. صياغة ملاحظة المراجعة بالهيكل الخماسي */}
          <div className="p-4 sm:p-5 rounded-xl bg-secondary/50 border border-primary/25 space-y-3">
            <span className="font-black text-primary text-base sm:text-lg block">
              9. صياغة ملاحظة المراجعة (وفق الهيكل الخماسي):
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-3.5 rounded-lg bg-card border border-border space-y-1">
                <span className="font-black text-foreground block">1) الحالة أو الوضع القائم:</span>
                <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">
                  {activeCase.auditFinding.condition}
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-card border border-border space-y-1">
                <span className="font-black text-foreground block">2) المعيار أو المتطلب:</span>
                <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">
                  {activeCase.auditFinding.criteria}
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-card border border-border space-y-1">
                <span className="font-black text-foreground block">3) السبب الجذري:</span>
                <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">
                  {activeCase.auditFinding.rootCause}
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-card border border-border space-y-1">
                <span className="font-black text-foreground block">4) الأثر أو المخاطر:</span>
                <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">
                  {activeCase.auditFinding.impact}
                </p>
              </div>
              <div className="p-3.5 rounded-lg bg-success/10 border border-primary/25 md:col-span-2 space-y-1">
                <span className="font-black text-primary block">5) التوصية أو الإجراء التصحيحي:</span>
                <p className="text-sm sm:text-base text-foreground/90 leading-[1.8]">
                  {activeCase.auditFinding.recommendation}
                </p>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-accent/50 border border-primary/20 space-y-1.5">
            <span className="font-black text-foreground block">10. التوصية المهنية الاستراتيجية:</span>
            <p className="text-sm sm:text-base text-foreground/90 leading-[1.8]">
              {activeCase.professionalRecommendation}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
