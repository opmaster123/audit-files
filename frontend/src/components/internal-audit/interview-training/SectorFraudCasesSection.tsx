// frontend/src/components/internal-audit/interview-training/SectorFraudCasesSection.tsx
import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Eye,
  FileCheck2,
  Printer,
  Scale,
  Search,
  ShieldAlert,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  FRAUD_SUSPICION_VS_PROOF_GUIDE,
  SectorAuditGuide,
} from "@/data/interviewTraining";
import { printSectorFraudCases } from "./sectorPrintExporter";

interface SectorFraudCasesSectionProps {
  activeSector: SectorAuditGuide;
}

function normalizeArabicFraudSearch(text: string): string {
  return String(text || "")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim()
    .toLowerCase();
}

export default function SectorFraudCasesSection({
  activeSector,
}: SectorFraudCasesSectionProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const normalizedQ = normalizeArabicFraudSearch(searchQuery);

  const filteredFraudCases = useMemo(() => {
    if (!normalizedQ) return activeSector.fraudRisksMatrix;
    return activeSector.fraudRisksMatrix.filter(
      (fr) =>
        normalizeArabicFraudSearch(fr.risk).includes(normalizedQ) ||
        normalizeArabicFraudSearch(fr.howToDetect).includes(normalizedQ) ||
        normalizeArabicFraudSearch(fr.auditTest).includes(normalizedQ) ||
        fr.evidenceRequired.some((ev) =>
          normalizeArabicFraudSearch(ev).includes(normalizedQ)
        )
    );
  }, [activeSector.fraudRisksMatrix, normalizedQ]);

  const filteredMistakes = useMemo(() => {
    if (!normalizedQ) return activeSector.commonMistakesToDetect;
    return activeSector.commonMistakesToDetect.filter((m) =>
      normalizeArabicFraudSearch(m).includes(normalizedQ)
    );
  }, [activeSector.commonMistakesToDetect, normalizedQ]);
  return (
    <div className="space-y-6" dir="rtl">
      {/* 1. أشهر حالات ومؤشرات الاحتيال في القطاع */}
      <Card className="relative overflow-hidden p-5 sm:p-7 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-destructive/[0.04] shadow-sm space-y-5 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-destructive/30 before:via-destructive before:to-destructive/30">
        <div className="flex items-start sm:items-center justify-between flex-wrap gap-3 border-b border-border pb-4">
          <div className="flex items-start gap-3 sm:gap-3.5">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center border border-destructive/20 shrink-0">
              <ShieldAlert className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <h3 className="text-lg sm:text-xl font-black text-foreground">
                أشهر حالات الاحتيال في {activeSector.title} وكيفية كشفها
              </h3>
              <p className="text-sm sm:text-base leading-[1.8] text-muted-foreground">
                لكل سيناريو احتيال: كيف يكتشفه المراجع، ما الأدلة المطلوبة، وما الاختبار الذي يثبت وجود الثغرة أمام اللجنة.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge className="bg-destructive/10 text-destructive border border-destructive/30 font-black text-sm hover:bg-destructive/15 px-3 py-1">
              {filteredFraudCases.length} من {activeSector.fraudRisksMatrix.length} سيناريوهات
            </Badge>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => printSectorFraudCases(activeSector)}
              className="h-9 text-sm font-black gap-2 rounded-xl bg-card hover:bg-destructive/10 border-destructive/30 text-foreground cursor-pointer print:hidden"
            >
              <Printer className="w-4 h-4 text-destructive" />
              <span>طباعة / PDF الاحتيال</span>
            </Button>
          </div>
        </div>

        {/* شريط البحث في سيناريوهات الاحتيال */}
        <div className="relative flex items-center print:hidden">
          <Search className="w-4 h-4 text-muted-foreground absolute right-3 pointer-events-none" />
          <Input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث في سيناريوهات الاحتيال، طرق الكشف، الأدلة، أو الاختبارات..."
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

        <div className="space-y-4">
          {filteredFraudCases.length === 0 ? (
            <div className="p-6 rounded-2xl border border-dashed border-destructive/30 bg-card text-center space-y-2.5">
              <p className="text-sm font-black text-foreground">
                لا توجد سيناريوهات احتيال مطابقة لبحثك
              </p>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setSearchQuery("")}
                className="rounded-xl text-xs font-black cursor-pointer"
              >
                عرض جميع السيناريوهات
              </Button>
            </div>
          ) : null}
          {filteredFraudCases.map((fr, idx) => (
            <div
              key={idx}
              className="p-4 sm:p-5 rounded-2xl bg-destructive/10 border border-destructive/30 space-y-3.5"
            >
              <div className="flex items-start gap-3">
                <span className="w-7 h-7 rounded-lg bg-card border border-destructive/30 text-destructive font-mono text-sm font-black flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span className="text-base sm:text-lg font-black text-foreground leading-snug">
                  {fr.risk}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-3.5 sm:p-4 rounded-xl bg-card border border-border space-y-1.5">
                  <span className="text-sm font-black text-foreground flex items-center gap-1.5">
                    <Eye className="w-4 h-4 text-primary shrink-0" />
                    <span>كيف يكتشفه المراجع:</span>
                  </span>
                  <p className="text-sm sm:text-base leading-[1.8] text-foreground/85">
                    {fr.howToDetect}
                  </p>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl bg-card border border-border space-y-1.5">
                  <span className="text-sm font-black text-foreground flex items-center gap-1.5">
                    <FileCheck2 className="w-4 h-4 text-primary shrink-0" />
                    <span>الأدلة التي يطلبها:</span>
                  </span>
                  <ul className="list-disc pr-5 space-y-1 text-sm sm:text-base leading-[1.8] text-foreground/85">
                    {fr.evidenceRequired.map((ev, i) => (
                      <li key={i}>{ev}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-3.5 sm:p-4 rounded-xl bg-card border border-border space-y-1.5">
                  <span className="text-sm font-black text-foreground flex items-center gap-1.5">
                    <AlertTriangle className="w-4 h-4 text-warning shrink-0" />
                    <span>الاختبار الميداني المنفَّذ:</span>
                  </span>
                  <p className="text-sm sm:text-base leading-[1.8] text-foreground/85">
                    {fr.auditTest}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* 2. أخطاء ومخالفات شائعة يجب رصدها */}
      {filteredMistakes.length > 0 && (
        <Card className="relative overflow-hidden p-5 sm:p-7 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-destructive/[0.04] shadow-sm space-y-4 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-destructive/30 before:via-destructive before:to-destructive/30">
          <div className="flex items-center gap-3 border-b border-border pb-4">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-destructive/10 text-destructive flex items-center justify-center border border-destructive/20 shrink-0">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <h4 className="text-base sm:text-lg font-black text-foreground">
              ثغرات وأخطاء شائعة تكشف التلاعب في {activeSector.title}
            </h4>
          </div>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm sm:text-base leading-[1.8] text-foreground/90">
            {filteredMistakes.map((mistake, i) => (
              <li
                key={i}
                className="p-3.5 sm:p-4 rounded-2xl bg-warning/10 border border-warning/30 leading-[1.8]"
              >
                • {mistake}
              </li>
            ))}
          </ul>
        </Card>
      )}

      {/* 3. القاعدة الذهبية أمام لجنة المقابلة: الاشتباه مقابل الإثبات */}
      <Card className="relative overflow-hidden p-5 sm:p-7 rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] shadow-sm space-y-4 before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="flex items-center gap-3 border-b border-border pb-4">
          <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0">
            <Scale className="w-5 h-5" />
          </div>
          <h4 className="text-base sm:text-lg font-black text-foreground">
            {FRAUD_SUSPICION_VS_PROOF_GUIDE.title}
          </h4>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="p-4 sm:p-5 rounded-2xl bg-warning/10 border border-warning/30 space-y-1.5">
            <strong className="text-base font-black text-foreground flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-warning shrink-0" />
              <span>الاشتباه (Red Flag):</span>
            </strong>
            <p className="text-sm sm:text-base leading-[1.8] text-foreground/90">
              {FRAUD_SUSPICION_VS_PROOF_GUIDE.suspicionDefinition}
            </p>
          </div>
          <div className="p-4 sm:p-5 rounded-2xl bg-accent/50 border border-primary/20 space-y-1.5">
            <strong className="text-base font-black text-primary block">
              الإثبات (Substantiated Proof):
            </strong>
            <p className="text-sm sm:text-base leading-[1.8] text-foreground/85">
              {FRAUD_SUSPICION_VS_PROOF_GUIDE.proofDefinition}
            </p>
          </div>
        </div>
        <div className="p-4 sm:p-5 rounded-2xl bg-secondary/40 border border-border space-y-1.5">
          <strong className="text-base font-black text-foreground block">
            حدود دور المراجع الداخلي:
          </strong>
          <ul className="list-disc pr-5 space-y-1.5 text-sm sm:text-base leading-[1.8] text-foreground/85">
            {FRAUD_SUSPICION_VS_PROOF_GUIDE.auditorBoundary.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>
        </div>
      </Card>
    </div>
  );
}
