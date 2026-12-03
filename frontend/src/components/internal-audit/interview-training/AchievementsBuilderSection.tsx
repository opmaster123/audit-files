// src/components/internal-audit/interview-training/AchievementsBuilderSection.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  Award,
  ChevronDown,
  ChevronUp,
  FileCheck2,
  HelpCircle,
  Layers,
  MessageSquare,
  Printer,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import {
  AchievementAxisId,
  SectorAuditGuide,
  resolveGroupedSectorAchievements,
} from "@/data/interviewTraining";
import { printSectorAchievements } from "./sectorPrintExporter";

interface AchievementsBuilderSectionProps {
  activeSector: SectorAuditGuide;
  activeSubSectorId?: string | null;
  onNavigateToBehavioral?: () => void;
  onCustomizationChange?: (count: number) => void;
  compactEmbedded?: boolean;
}

export default function AchievementsBuilderSection({
  activeSector,
  activeSubSectorId,
  onNavigateToBehavioral,
  onCustomizationChange: _onCustomizationChange,
  compactEmbedded = false,
}: AchievementsBuilderSectionProps) {
  const groupedAxes = useMemo(
    () => resolveGroupedSectorAchievements(activeSector.id, activeSubSectorId),
    [activeSector.id, activeSubSectorId]
  );

  const [selectedAxis, setSelectedAxis] = useState<"all" | AchievementAxisId>("all");
  const [expandedProofIds, setExpandedProofIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    setSelectedAxis("all");
    setExpandedProofIds({});
  }, [activeSector.id, activeSubSectorId]);

  const totalCount = useMemo(
    () => groupedAxes.reduce((sum, g) => sum + g.achievements.length, 0),
    [groupedAxes]
  );

  const visibleAxes = useMemo(() => {
    if (selectedAxis === "all") return groupedAxes;
    return groupedAxes.filter((g) => g.axis.id === selectedAxis);
  }, [groupedAxes, selectedAxis]);

  const activeAxisMeta = useMemo(
    () => groupedAxes.find((g) => g.axis.id === selectedAxis)?.axis || null,
    [groupedAxes, selectedAxis]
  );

  return (
    <div className="space-y-6" dir="rtl">
      {/* ترويسة مبسطة + أزرار المحاور + مفتاح الطباعة */}
      <Card className="relative overflow-hidden p-5 sm:p-7 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] shadow-sm space-y-5 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="flex items-start sm:items-center justify-between flex-wrap gap-3">
          <div className="flex items-start gap-3 sm:gap-3.5">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg sm:text-xl font-black text-foreground">
                الإنجازات المهنية الموثّقة في {activeSector.title}
              </h3>
              <p className="text-sm sm:text-base leading-[1.8] text-muted-foreground">
                5 محاور مهنية × إنجازان حقيقيان لكل محور ({totalCount} حالات مهنية كاملة لإثبات كفاءتك واحترافيتك أمام لجنة المقابلة).
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap print:hidden">
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() =>
                printSectorAchievements(
                  activeSector,
                  visibleAxes,
                  activeAxisMeta ? activeAxisMeta.title : undefined
                )
              }
              className="h-9 text-sm font-black gap-2 rounded-xl bg-card hover:bg-accent/50 border-primary/30 text-foreground cursor-pointer"
            >
              <Printer className="w-4 h-4 text-primary" />
              <span>
                {selectedAxis === "all"
                  ? `طباعة / PDF إنجازات القطاع (${totalCount})`
                  : `طباعة / PDF إنجازات المحور (${visibleAxes[0]?.achievements.length || 2})`}
              </span>
            </Button>

            {!compactEmbedded && onNavigateToBehavioral && (
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={onNavigateToBehavioral}
                className="h-9 text-sm font-bold gap-1.5 rounded-xl bg-card hover:bg-accent/50 border-border text-foreground cursor-pointer"
              >
                <MessageSquare className="w-4 h-4 text-primary" />
                <span>الأسئلة السلوكية</span>
              </Button>
            )}
          </div>
        </div>

        {/* شريط تصفية المحاور الخمسة */}
        <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-border print:hidden">
          <button
            type="button"
            onClick={() => setSelectedAxis("all")}
            className={cn(
              "px-3.5 py-2 rounded-xl text-xs sm:text-sm font-black border transition-all cursor-pointer",
              selectedAxis === "all"
                ? "bg-primary text-primary-foreground border-primary shadow-xs"
                : "bg-secondary/60 text-foreground border-border hover:bg-accent"
            )}
          >
            جميع المحاور ({totalCount})
          </button>

          {groupedAxes.map(({ axis, achievements }) => {
            const isSelected = selectedAxis === axis.id;
            return (
              <button
                key={axis.id}
                type="button"
                onClick={() => setSelectedAxis(axis.id)}
                className={cn(
                  "px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-all cursor-pointer",
                  isSelected
                    ? "bg-primary text-primary-foreground border-primary font-black shadow-xs"
                    : "bg-secondary/60 text-foreground border-border hover:bg-accent"
                )}
              >
                {axis.number}. {axis.shortLabel} ({achievements.length})
              </button>
            );
          })}
        </div>
      </Card>

      {/* عرض المحاور: وتحت كل محور إنجازان مهنيان حقيقيان بالحالة الكاملة */}
      <div className="space-y-6">
        {visibleAxes.map((group) => {
          const { axis, achievements } = group;
          return (
            <Card
              key={axis.id}
              className="p-5 sm:p-7 rounded-3xl border border-border bg-card shadow-sm space-y-5"
            >
              {/* رأس المحور */}
              <div className="flex items-start sm:items-center justify-between flex-wrap gap-3 border-b border-border pb-4">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary/10 text-primary border border-primary/25 flex items-center justify-center shrink-0">
                    <Layers className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge className="bg-primary text-primary-foreground text-xs font-black px-2.5 py-0.5">
                        المحور {axis.number}
                      </Badge>
                      <Badge
                        variant="outline"
                        className="text-xs font-black border-primary/25 bg-accent/50 text-primary px-2.5 py-0.5"
                      >
                        إنجازان مهنيان
                      </Badge>
                    </div>
                    <h4 className="text-base sm:text-lg font-black text-foreground">
                      {axis.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-[1.7]">
                      {axis.subtitle}
                    </p>
                  </div>
                </div>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => printSectorAchievements(activeSector, [group], axis.title)}
                  className="h-8 px-3 rounded-xl text-xs font-black gap-1.5 bg-card hover:bg-accent/50 border-primary/30 text-foreground cursor-pointer print:hidden shrink-0"
                >
                  <Printer className="w-3.5 h-3.5 text-primary" />
                  <span>طباعة المحور</span>
                </Button>
              </div>

              {/* الإنجازان الحقيقيان أسفل المحور بنظام الملخص التنفيذي */}
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
                {achievements.map((ach) => {
                  const hasProofOrProbes = Boolean(
                    ach.auditEvidenceAndTools?.length || ach.expectedInterviewerProbes?.length
                  );
                  const isProofOpen = Boolean(expandedProofIds[ach.id]);

                  return (
                    <div
                      key={ach.id}
                      className="flex flex-col p-4 sm:p-5 rounded-2xl border border-primary/20 bg-gradient-to-br from-secondary/30 via-card to-primary/[0.03] space-y-3"
                    >
                      {/* عنوان الإنجاز */}
                      <div className="space-y-2 border-b border-border/80 pb-3">
                        <div className="flex items-start gap-2.5">
                          <Badge
                            variant="secondary"
                            className="font-mono font-black text-xs bg-primary/10 text-primary border border-primary/20 px-2 py-0.5 shrink-0 mt-0.5"
                          >
                            إنجاز #{ach.number}
                          </Badge>
                          <h5 className="text-sm sm:text-base font-black text-foreground leading-snug">
                            {ach.title}
                          </h5>
                        </div>
                        {ach.detailedExplanation && (
                          <p className="text-xs sm:text-sm text-muted-foreground leading-[1.75]">
                            {ach.detailedExplanation}
                          </p>
                        )}
                      </div>

                      {/* ملخص الحالة المهنية الكاملة (التحدي / الإجراء ودورك / النتيجة والأثر) */}
                      <div className="space-y-2.5">
                        {/* 1. التحدي */}
                        <div className="p-3 rounded-xl bg-destructive/[0.04] border border-destructive/15 text-xs sm:text-sm leading-[1.75] text-foreground/90">
                          <span className="font-black text-destructive ml-1.5">التحدي:</span>
                          <span>{ach.challenge}</span>
                        </div>

                        {/* 2. الإجراء ودورك الشخصي */}
                        <div className="p-3 rounded-xl bg-secondary/40 border border-border space-y-1.5 text-xs sm:text-sm leading-[1.75] text-foreground/90">
                          <div>
                            <span className="font-black text-foreground ml-1.5">الإجراء:</span>
                            <span>{ach.actionTaken}</span>
                          </div>
                          <div className="pt-1 border-t border-border/60">
                            <span className="font-black text-primary ml-1.5">دورك:</span>
                            <span>{ach.personalRole}</span>
                          </div>
                        </div>

                        {/* 3. النتيجة والأثر المؤسسي */}
                        <div className="p-3 rounded-xl bg-accent/50 border border-primary/20 space-y-1.5 text-xs sm:text-sm leading-[1.75] text-foreground/90">
                          <div>
                            <span className="font-black text-foreground ml-1.5">النتيجة:</span>
                            <span>{ach.achievedResult}</span>
                          </div>
                          <div className="pt-1 border-t border-primary/15">
                            <span className="font-black text-primary ml-1.5">القيمة المضافة:</span>
                            <span>{ach.organizationalValue}</span>
                          </div>
                        </div>
                      </div>

                      {/* زر عرض/إخفاء الأدلة وأسئلة اللجنة عند الحاجة */}
                      {hasProofOrProbes && (
                        <div className="mt-auto pt-1 space-y-2.5">
                          <Button
                            type="button"
                            size="sm"
                            variant="outline"
                            onClick={() =>
                              setExpandedProofIds((prev) => ({
                                ...prev,
                                [ach.id]: !prev[ach.id],
                              }))
                            }
                            className="h-8 px-3 rounded-xl text-xs font-bold gap-1.5 bg-card hover:bg-accent/50 border-border text-foreground/85 cursor-pointer print:hidden"
                          >
                            {isProofOpen ? (
                              <>
                                <ChevronUp className="w-3.5 h-3.5 text-primary" />
                                <span>إخفاء الأدلة وأسئلة اللجنة</span>
                              </>
                            ) : (
                              <>
                                <ChevronDown className="w-3.5 h-3.5 text-primary" />
                                <span>عرض الأدلة وأسئلة اللجنة</span>
                              </>
                            )}
                          </Button>

                          <div
                            className={cn(
                              "space-y-2.5 pt-1",
                              !isProofOpen && "hidden print:block"
                            )}
                          >
                            {ach.auditEvidenceAndTools && ach.auditEvidenceAndTools.length > 0 && (
                              <div className="p-3 rounded-xl bg-accent/40 border border-primary/20 space-y-1.5">
                                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-foreground">
                                  <FileCheck2 className="w-3.5 h-3.5 text-primary shrink-0" />
                                  <span>الأدلة والأدوات العملية الداعمة</span>
                                </div>
                                <ul className="list-disc pr-4 space-y-1 text-xs leading-[1.7] text-foreground/85">
                                  {ach.auditEvidenceAndTools.map((tool, tIdx) => (
                                    <li key={tIdx}>{tool}</li>
                                  ))}
                                </ul>
                              </div>
                            )}

                            {ach.expectedInterviewerProbes &&
                              ach.expectedInterviewerProbes.length > 0 && (
                                <div className="p-3 rounded-xl bg-warning/10 border border-warning/30 space-y-1.5">
                                  <div className="flex items-center gap-1.5 text-xs sm:text-sm font-black text-foreground">
                                    <HelpCircle className="w-3.5 h-3.5 text-warning shrink-0" />
                                    <span>أسئلة المتابعة المتوقعة</span>
                                  </div>
                                  <ul className="list-disc pr-4 space-y-1 text-xs leading-[1.7] text-foreground/85">
                                    {ach.expectedInterviewerProbes.map((probe, pIdx) => (
                                      <li key={pIdx}>{probe}</li>
                                    ))}
                                  </ul>
                                </div>
                              )}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
