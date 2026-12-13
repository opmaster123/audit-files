// frontend/src/components/internal-audit/interview-training/SectorRisksControlsSection.tsx
import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  ClipboardCheck,
  FileSearch,
  Layers,
  Printer,
  Search,
  ShieldCheck,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";
import {
  SectorAuditGuide,
  resolveEffectivePlaybook,
} from "@/data/interviewTraining";
import { printSectorRisksAndControls } from "./sectorPrintExporter";
import SectorRiskCategoryCards from "./SectorRiskCategoryCards";

interface SectorRisksControlsSectionProps {
  activeSector: SectorAuditGuide;
  activeSubSectorId?: string | null;
}

function normalizeArabicRisksSearch(text: string): string {
  return String(text || "")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim()
    .toLowerCase();
}

export default function SectorRisksControlsSection({
  activeSector,
  activeSubSectorId,
}: SectorRisksControlsSectionProps) {
  const playbook = resolveEffectivePlaybook(activeSector.id, activeSubSectorId);
  const [searchQuery, setSearchQuery] = useState("");
  const q = normalizeArabicRisksSearch(searchQuery);

  const filteredControls = useMemo(() => {
    if (!q) return activeSector.keyControls;
    return activeSector.keyControls.filter((c) => normalizeArabicRisksSearch(c).includes(q));
  }, [activeSector.keyControls, q]);

  const filteredAuditTests = useMemo(() => {
    if (!q) return activeSector.auditTestsToPerform;
    return activeSector.auditTestsToPerform.filter(
      (t) =>
        normalizeArabicRisksSearch(t.testName).includes(q) ||
        normalizeArabicRisksSearch(t.linkedRisk).includes(q) ||
        normalizeArabicRisksSearch(t.objective).includes(q) ||
        normalizeArabicRisksSearch(t.evidence).includes(q)
    );
  }, [activeSector.auditTestsToPerform, q]);

  const filteredRegisterRows = useMemo(() => {
    if (!q) return playbook.riskRegisterSample;
    return playbook.riskRegisterSample.filter(
      (r) =>
        normalizeArabicRisksSearch(r.risk).includes(q) ||
        normalizeArabicRisksSearch(r.category).includes(q) ||
        normalizeArabicRisksSearch(r.keyControl).includes(q)
    );
  }, [playbook.riskRegisterSample, q]);

  const filteredFindings = useMemo(() => {
    if (!q) return activeSector.realisticFindings;
    return activeSector.realisticFindings.filter(
      (f) =>
        normalizeArabicRisksSearch(f.title).includes(q) ||
        normalizeArabicRisksSearch(f.condition).includes(q) ||
        normalizeArabicRisksSearch(f.rootCause).includes(q) ||
        normalizeArabicRisksSearch(f.recommendation).includes(q)
    );
  }, [activeSector.realisticFindings, q]);

  return (
    <div className="space-y-6" dir="rtl">
      {/* 1. أشهر مخاطر القطاع (استراتيجية، تشغيلية، مالية) */}
      <Card className="relative overflow-hidden p-5 sm:p-7 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] shadow-sm space-y-5 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="flex items-start sm:items-center justify-between flex-wrap gap-3 border-b border-border pb-4">
          <div className="flex items-start gap-3 sm:gap-3.5">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg sm:text-xl font-black text-foreground">
                أشهر حالات المخاطر في {activeSector.title} وكيفية التحكم فيها
              </h3>
              <p className="text-sm sm:text-base leading-[1.8] text-muted-foreground">
                خريطة المخاطر الحرجة للقطاع مقسّمة حسب طبيعتها، مقرونةً بالضوابط الرقابية واختبارات المراجعة الميدانية.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge
              variant="outline"
              className="text-sm font-bold border-primary/20 bg-accent/50 text-foreground px-3 py-1"
            >
              {activeSector.title}
            </Badge>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => printSectorRisksAndControls(activeSector, activeSubSectorId)}
              className="h-9 text-sm font-black gap-2 rounded-xl bg-card hover:bg-accent/50 border-primary/30 text-foreground cursor-pointer print:hidden"
            >
              <Printer className="w-4 h-4 text-primary" />
              <span>طباعة / PDF المخاطر</span>
            </Button>
          </div>
        </div>

        {/* شريط البحث السريع في المخاطر والضوابط والاختبارات */}
        <div className="relative flex items-center print:hidden">
          <Search className="w-4 h-4 text-muted-foreground absolute right-3 pointer-events-none" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث في المخاطر، الضوابط الرقابية، اختبارات المراجعة، أو سجل المخاطر..."
            className="pr-9 pl-9 h-10 text-sm bg-secondary/40 border-border rounded-xl"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="مسح البحث"
              className="absolute left-3 text-muted-foreground hover:text-foreground cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <SectorRiskCategoryCards
          activeSector={activeSector}
          activeSubSectorId={activeSubSectorId}
          titlePrefixStyle="numeric"
          externalSearchQuery={searchQuery}
        />
      </Card>

      {/* 2. كيفية التحكم فيها (الضوابط الرقابية الأساسية + اختبارات التحقق) */}
      <Card className="relative overflow-hidden p-5 sm:p-7 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] shadow-sm space-y-5 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h4 className="text-base sm:text-lg font-black text-foreground">
            كيفية التحكم في هذه المخاطر (الضوابط الرقابية الأساسية)
          </h4>
        </div>

        <div className="p-4 sm:p-5 rounded-2xl bg-accent/50 border border-primary/20">
          {filteredControls.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-2">
              لا توجد ضوابط مطابقة لعبارة البحث.
            </p>
          ) : (
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm sm:text-base leading-[1.8] text-foreground/85">
              {filteredControls.map((ctrl, i) => (
                <li
                  key={i}
                  className="p-3.5 rounded-xl bg-card border border-border flex items-start gap-3"
                >
                  <span className="w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-mono font-black flex items-center justify-center shrink-0 mt-1">
                    {i + 1}
                  </span>
                  <span className="leading-[1.8]">{ctrl}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="space-y-3">
          <h5 className="text-base sm:text-lg font-black text-foreground flex items-center gap-2">
            <ClipboardCheck className="w-5 h-5 text-primary shrink-0" />
            <span>
              اختبارات المراجعة للتحقق من فاعلية الضوابط ({filteredAuditTests.length} من {activeSector.auditTestsToPerform.length}):
            </span>
          </h5>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-3.5">
            {filteredAuditTests.map((t, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-secondary/40 border border-border space-y-2 text-sm sm:text-base leading-[1.8]"
              >
                <span className="font-black text-foreground block">{t.testName}</span>
                <p className="text-foreground/85">
                  <strong>الخطر المرتبط: </strong>
                  {t.linkedRisk}
                </p>
                <p className="text-foreground/85">
                  <strong>الهدف: </strong>
                  {t.objective}
                </p>
                <p className="text-primary font-semibold">
                  <strong>الدليل المطلوب: </strong>
                  {t.evidence}
                </p>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* 3. سجل المخاطر التطبيقي للقطاع */}
      {filteredRegisterRows.length > 0 && (
        <Card className="relative overflow-hidden p-5 sm:p-7 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] shadow-sm space-y-4 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <Layers className="w-5 h-5" />
            </div>
            <h4 className="text-base sm:text-lg font-black text-foreground">
              سجل المخاطر التطبيقي والضوابط في {activeSector.title}
            </h4>
          </div>
          <div className="overflow-x-auto rounded-2xl border border-border">
            <table className="w-full text-sm sm:text-base leading-[1.8] text-right">
              <thead className="bg-accent/50 border-b border-border text-foreground">
                <tr>
                  <th className="p-3.5 font-black">الخطر</th>
                  <th className="p-3.5 font-black whitespace-nowrap">الفئة</th>
                  <th className="p-3.5 font-black whitespace-nowrap">الخطر الكامن</th>
                  <th className="p-3.5 font-black">الضابط الرقابي الحاكم</th>
                  <th className="p-3.5 font-black whitespace-nowrap">الخطر المتبقي</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border bg-card">
                {filteredRegisterRows.map((row, idx) => (
                  <tr key={idx} className="hover:bg-secondary/40 transition-colors">
                    <td className="p-3.5 font-bold text-foreground">{row.risk}</td>
                    <td className="p-3.5 text-muted-foreground whitespace-nowrap">{row.category}</td>
                    <td className="p-3.5 font-mono font-bold text-destructive whitespace-nowrap">
                      {row.inherentScore}
                    </td>
                    <td className="p-3.5 text-foreground/85">{row.keyControl}</td>
                    <td className="p-3.5 font-mono font-bold text-primary whitespace-nowrap">
                      {row.residualScore}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      )}

      {/* 4. أمثلة ملاحظات مراجعة واقعية (5Cs) */}
      {filteredFindings.length > 0 && (
        <Card className="relative overflow-hidden p-5 sm:p-7 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] shadow-sm space-y-5 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
              <FileSearch className="w-5 h-5" />
            </div>
            <h4 className="text-base sm:text-lg font-black text-foreground">
              نماذج ملاحظات مراجعة واقعية للقطاع ({filteredFindings.length})
            </h4>
          </div>
          <div className="space-y-4">
            {filteredFindings.map((f, idx) => (
              <div
                key={idx}
                className="p-4 sm:p-5 rounded-2xl bg-secondary/40 border border-border space-y-3.5"
              >
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <span className="text-base sm:text-lg font-black text-foreground">{f.title}</span>
                  <Badge
                    className={cn(
                      "text-sm font-black border px-3 py-0.5",
                      f.severity === "حرج"
                        ? "bg-destructive/10 text-destructive border-destructive/30 hover:bg-destructive/15"
                        : f.severity === "مرتفع"
                        ? "bg-warning/10 text-foreground border-warning/30 hover:bg-warning/15"
                        : "bg-accent/50 text-primary border-primary/20 hover:bg-accent/70"
                    )}
                  >
                    الأهمية: {f.severity}
                  </Badge>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm sm:text-base leading-[1.8]">
                  <div className="p-3.5 sm:p-4 rounded-xl bg-card border border-border space-y-1">
                    <strong className="text-foreground block">1. الحالة:</strong>
                    <p className="text-foreground/85 leading-[1.8]">{f.condition}</p>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-xl bg-card border border-border space-y-1">
                    <strong className="text-foreground block">2. المعيار:</strong>
                    <p className="text-foreground/85 leading-[1.8]">{f.criteria}</p>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-xl bg-card border border-border space-y-1">
                    <strong className="text-foreground block">3. السبب الجذري:</strong>
                    <p className="text-foreground/85 leading-[1.8]">{f.rootCause}</p>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-xl bg-card border border-border space-y-1">
                    <strong className="text-foreground block">4. الأثر والمخاطر:</strong>
                    <p className="text-foreground/85 leading-[1.8]">{f.impact}</p>
                  </div>
                  <div className="p-3.5 sm:p-4 rounded-xl bg-accent/50 border border-primary/20 md:col-span-2 space-y-1">
                    <strong className="text-primary block">5. التوصية والتحكم:</strong>
                    <p className="text-foreground/85 leading-[1.8]">{f.recommendation}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
