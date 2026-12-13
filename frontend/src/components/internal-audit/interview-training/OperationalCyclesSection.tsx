// src/components/internal-audit/interview-training/OperationalCyclesSection.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  Building2,
  CheckCircle2,
  ClipboardList,
  Eye,
  EyeOff,
  FileText,
  Layers,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Target,
  Workflow,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  SECTION_6_OPERATIONAL_CYCLES,
  SECTOR_APPLICABLE_CYCLE_IDS,
  SectorAuditGuide,
  SectorId,
} from "@/data/interviewTraining";

interface OperationalCyclesSectionProps {
  activeSector: SectorAuditGuide;
  practiceMode?: boolean;
  masteredIds: Record<string, boolean>;
  onToggleMastered: (id: string) => void;
  onJumpToSectorGuide?: (sectorId: SectorId) => void;
}

export default function OperationalCyclesSection({
  activeSector,
  practiceMode: _practiceMode,
  masteredIds,
  onToggleMastered,
  onJumpToSectorGuide,
}: OperationalCyclesSectionProps) {
  const sectorCycles = useMemo(() => {
    const allowedIds = SECTOR_APPLICABLE_CYCLE_IDS[activeSector.id] || [];
    return SECTION_6_OPERATIONAL_CYCLES.filter((c) => allowedIds.includes(c.id));
  }, [activeSector.id]);

  const [selectedCycleId, setSelectedCycleId] = useState<string>(
    sectorCycles[0]?.id || SECTION_6_OPERATIONAL_CYCLES[0].id
  );
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!sectorCycles.some((c) => c.id === selectedCycleId) && sectorCycles[0]) {
      setSelectedCycleId(sectorCycles[0].id);
    }
  }, [sectorCycles, selectedCycleId]);

  const activeCycle = useMemo(() => {
    return sectorCycles.find((c) => c.id === selectedCycleId) || sectorCycles[0];
  }, [sectorCycles, selectedCycleId]);

  if (!activeCycle) return null;

  const isMastered = Boolean(masteredIds[activeCycle.id]);
  const isAnswerVisible = Boolean(revealedIds[activeCycle.id]);

  return (
    <div className="space-y-5" dir="rtl">
      <Card className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="flex items-start justify-between flex-wrap gap-3">
          <div className="flex items-start gap-3 flex-1 min-w-[240px]">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0 mt-0.5">
              <Workflow className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-primary/10 text-primary border border-primary/25 font-black text-sm hover:bg-primary/15">
                  القسم السادس
                </Badge>
                <Badge variant="outline" className="text-sm font-bold border-info/30 bg-info/10 text-foreground">
                  الدورات التشغيلية الخاصة بـ: {activeSector.title} ({sectorCycles.length} دورات)
                </Badge>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-foreground">
                مراجعة العمليات التشغيلية المطبقة في {activeSector.title}
              </h3>
              <p className="text-sm sm:text-base text-foreground/85 leading-[1.8]">
                تُعرض هنا فقط الدورات التشغيلية التي تنطبق فعلياً على طبيعة عمل {activeSector.title} من بدايتها إلى نهايتها، مع خطواتها ومخاطرها وضوابطها وأدلتها وسؤال المقابلة التطبيقي.
              </p>
            </div>
          </div>
          {onJumpToSectorGuide && (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => onJumpToSectorGuide(activeSector.id)}
              className="text-sm font-bold gap-1.5 bg-card hover:bg-accent border-primary/30 text-foreground"
            >
              <Building2 className="w-4 h-4 text-primary" />
              <span>دليل تشغيل: {activeSector.title}</span>
              <ArrowLeft className="w-4 h-4" />
            </Button>
          )}
        </div>
      </Card>

      {/* شبكة اختيار الدورات المطبقة على القطاع المختار */}
      <div
        className={cn(
          "grid gap-3",
          sectorCycles.length <= 2
            ? "grid-cols-1 sm:grid-cols-2"
            : sectorCycles.length === 3
            ? "grid-cols-1 md:grid-cols-3"
            : sectorCycles.length === 4
            ? "grid-cols-1 sm:grid-cols-2 xl:grid-cols-4"
            : sectorCycles.length <= 6
            ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3"
            : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        )}
      >
        {sectorCycles.map((cycle, idx) => {
          const isSelected = cycle.id === activeCycle.id;
          const done = Boolean(masteredIds[cycle.id]);
          return (
            <button
              key={cycle.id}
              type="button"
              onClick={() => setSelectedCycleId(cycle.id)}
              className={cn(
                "p-3.5 rounded-xl border text-right transition-all cursor-pointer flex items-start justify-between gap-2",
                isSelected
                  ? "bg-gradient-to-br from-primary/10 via-card to-accent/60 border-2 border-primary text-foreground shadow-sm"
                  : done
                  ? "bg-success/10 border-success/30 text-foreground hover:border-primary/50"
                  : "bg-card border-border text-foreground hover:border-primary/40 hover:bg-accent/40"
              )}
            >
              <div className="space-y-1 min-w-0">
                <span
                  className={cn(
                    "text-xs font-black flex items-center gap-1.5",
                    isSelected ? "text-primary" : "text-muted-foreground"
                  )}
                >
                  {isSelected && (
                    <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
                  )}
                  <span>
                    الدورة {idx + 1} من {sectorCycles.length}
                  </span>
                </span>
                <span className="text-sm font-black block leading-snug text-foreground">{cycle.title}</span>
              </div>
              {done && (
                <CheckCircle2
                  className={cn(
                    "w-4 h-4 shrink-0 mt-0.5",
                    isSelected ? "text-primary" : "text-success"
                  )}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* تفاصيل الدورة المختارة */}
      <Card className="p-5 sm:p-6 rounded-2xl sm:rounded-3xl shadow-sm border border-border bg-card space-y-6 relative overflow-hidden before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="flex items-start justify-between flex-wrap gap-3 border-b border-border pb-4">
          <div className="flex items-start gap-3 flex-1 min-w-[240px]">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0 mt-0.5">
              <Workflow className="w-5 h-5" />
            </div>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="w-2.5 h-2.5 rounded-full bg-primary animate-pulse shrink-0" />
                <h4 className="text-lg sm:text-xl font-black text-foreground">{activeCycle.title}</h4>
                <Badge variant="outline" className="bg-info/10 text-foreground border-info/30 text-sm font-bold">
                  مطبّقة في {activeSector.title}
                </Badge>
              </div>
              <p className="text-sm sm:text-base text-muted-foreground font-medium leading-[1.8]">{activeCycle.subtitle}</p>
            </div>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => onToggleMastered(activeCycle.id)}
            className={cn(
              "text-sm font-bold gap-1.5",
              isMastered && "bg-success/15 hover:bg-success/20 text-foreground border-primary/40"
            )}
          >
            <CheckCircle2 className={cn("w-4 h-4", isMastered ? "text-success" : "text-muted-foreground")} />
            <span>{isMastered ? "تم إتقان الدورة" : "تحديد الدورة كمتقنة"}</span>
          </Button>
        </div>

        {/* مسار الدورة خطوة بخطوة */}
        <div className="space-y-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <h5 className="text-base sm:text-lg font-black text-foreground">
              خريطة الدورة من البداية إلى النهاية (الخطوة ← المالك ← الخطر ← الضابط)
            </h5>
          </div>
          <div className="space-y-3">
            {activeCycle.endToEndSteps.map((st, idx) => (
              <div
                key={idx}
                className="p-4 rounded-xl bg-secondary/50 border border-border grid grid-cols-1 lg:grid-cols-12 gap-3.5 items-start"
              >
                <div className="lg:col-span-3 space-y-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm sm:text-base font-black text-primary">{st.step}</span>
                    <ArrowLeft className="w-4 h-4 text-muted-foreground hidden lg:inline" />
                  </div>
                  <span className="text-sm font-bold text-muted-foreground block leading-[1.8]">
                    المسؤول: {st.owner}
                  </span>
                </div>

                <div className="lg:col-span-4 p-3 rounded-xl bg-destructive/10 border border-destructive/25 space-y-1">
                  <span className="text-sm font-black text-destructive flex items-center gap-1.5">
                    <ShieldAlert className="w-4 h-4 text-destructive shrink-0" />
                    الخطر الرئيسي:
                  </span>
                  <p className="text-sm sm:text-base text-foreground/90 leading-[1.8]">{st.keyRisk}</p>
                </div>

                <div className="lg:col-span-5 p-3 rounded-xl bg-success/10 border border-success/25 space-y-1">
                  <span className="text-sm font-black text-primary flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-success shrink-0" />
                    الضابط الرقابي الحرج:
                  </span>
                  <p className="text-sm sm:text-base text-foreground/90 leading-[1.8]">{st.keyControl}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* التخصيص القطاعي + الأدلة + الاختبارات */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3.5">
          <div className="p-4 rounded-xl bg-warning/10 border border-warning/30 space-y-2.5">
            <h6 className="text-base font-black text-foreground flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-warning shrink-0" />
              <span>تخصيص الدورة في {activeSector.title}:</span>
            </h6>
            <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
              {activeCycle.sectorCustomizationNotes.map((note, i) => (
                <li key={i}>{note}</li>
              ))}
              {activeSector.coreOperationalProcesses.slice(0, 2).map((p, i) => (
                <li key={`sec-p-${i}`}>ارتباط بعملية القطاع: {p}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-info/10 border border-info/25 space-y-2.5">
            <h6 className="text-base font-black text-foreground flex items-center gap-1.5">
              <FileText className="w-4 h-4 text-info shrink-0" />
              <span>المستندات والأدلة المطلوبة:</span>
            </h6>
            <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
              {activeCycle.documentsAndEvidence.map((doc, i) => (
                <li key={i}>{doc}</li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-xl bg-success/10 border border-success/25 space-y-2.5">
            <h6 className="text-base font-black text-foreground flex items-center gap-1.5">
              <ClipboardList className="w-4 h-4 text-primary shrink-0" />
              <span>اختبارات المراجعة العملية:</span>
            </h6>
            <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8]">
              {activeCycle.auditTests.map((t, i) => (
                <li key={i}>{t}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* سؤال المقابلة التطبيقي للدورة */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-br from-card via-card to-primary/[0.04] border border-border space-y-3.5">
          <div className="space-y-2">
            <Badge className="bg-warning/15 text-foreground border border-warning/30 text-sm font-black hover:bg-warning/20">
              سؤال مقابلة تطبيقي حول الدورة
            </Badge>
            <h6 className="text-base sm:text-lg font-black text-foreground leading-[1.6]">{activeCycle.interviewQuestion}</h6>
            <div className="pt-1 print:hidden">
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() =>
                  setRevealedIds((p) => ({ ...p, [activeCycle.id]: !p[activeCycle.id] }))
                }
                className={cn(
                  "h-8 px-3 rounded-lg text-xs sm:text-sm font-black gap-1.5",
                  isAnswerVisible
                    ? "bg-secondary hover:bg-secondary/80 text-foreground border-border"
                    : "bg-primary hover:bg-primary/90 text-primary-foreground border-primary"
                )}
              >
                {isAnswerVisible ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{isAnswerVisible ? "إخفاء الإجابة" : "عرض الإجابة"}</span>
              </Button>
            </div>
          </div>

          <div
            className={cn(
              "p-4 sm:p-5 rounded-xl bg-gradient-to-br from-success/10 via-card to-info/10 border border-primary/25 space-y-3 text-sm sm:text-base animate-in fade-in duration-200",
              !isAnswerVisible && "hidden print:block"
            )}
          >
            <div className="flex items-center justify-between flex-wrap gap-2 border-b border-primary/20 pb-2">
              <span className="font-black text-primary flex items-center gap-1.5 text-base sm:text-lg">
                <BookOpen className="w-4 h-4 text-primary shrink-0" />
                الإجابة النموذجية (وفق المعايير المهنية)
              </span>
            </div>
            <div className="p-3.5 rounded-xl bg-card border border-primary/20 space-y-1.5">
              <span className="font-black text-primary flex items-center gap-1.5 text-sm sm:text-base">
                <BookOpen className="w-4 h-4 text-primary shrink-0" />
                أولاً — التأصيل والمفهوم (ماذا أعرف؟):
              </span>
              <p className="text-foreground/85 leading-[1.8]">{activeCycle.modelAnswer3D.whatIKnow}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-card border border-info/25 space-y-1.5">
              <span className="font-black text-foreground flex items-center gap-1.5 text-sm sm:text-base">
                <Target className="w-4 h-4 text-info shrink-0" />
                ثانياً — التطبيق والاختبار (كيف أطبقه؟):
              </span>
              <p className="text-foreground/85 leading-[1.8]">{activeCycle.modelAnswer3D.howIApplyIt}</p>
            </div>
            <div className="p-3.5 rounded-xl bg-card border border-success/25 space-y-1.5">
              <span className="font-black text-primary flex items-center gap-1.5 text-sm sm:text-base">
                <Sparkles className="w-4 h-4 text-primary shrink-0" />
                ثالثاً — القيمة المضافة للمؤسسة:
              </span>
              <p className="text-foreground/85 leading-[1.8]">{activeCycle.modelAnswer3D.valueAdded}</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
