// src/components/internal-audit/interview-training/InterviewQAExplorer.tsx
import React, { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  Award,
  BookOpen,
  Building2,
  ChevronDown,
  ChevronUp,
  ClipboardCheck,
  Copy,
  Eye,
  EyeOff,
  FileSearch,
  HelpCircle,
  Lightbulb,
  Printer,
  RotateCcw,
  Scale,
  Search,
  ShieldAlert,
  Sparkles,
  Target,
  X,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import {
  FRAUD_SUSPICION_VS_PROOF_GUIDE,
  InterviewQAItem,
  SectorAuditGuide,
  getFollowUpModelAnswer,
  getSectorApplicationForQA,
} from "@/data/interviewTraining";
import { printInterviewSectionQA } from "./sectorPrintExporter";

interface InterviewQAExplorerProps {
  sectionNumber: 1 | 2 | 3 | 4 | 5 | 8 | 9 | 10;
  sectionTitle: string;
  sectionSubtitle: string;
  items: InterviewQAItem[];
  activeSector: SectorAuditGuide;
  onNavigateToAchievements?: () => void;
}

function normalizeArabicQuery(text: string): string {
  return String(text || "")
    .replace(/[\u064B-\u065F\u0670]/g, "")
    .replace(/[أإآ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ة/g, "ه")
    .trim()
    .toLowerCase();
}

const SEC9_FINDING_DRAFTS_STORAGE_KEY = "khutta_interview_sec9_finding_draft_v1";

type DetailPanelKey = "none" | "sector" | "followup" | "flags" | "all";

type FindingDraftFields = {
  condition: string;
  criteria: string;
  rootCause: string;
  impact: string;
  recommendation: string;
};

const EMPTY_FINDING_DRAFT: FindingDraftFields = {
  condition: "",
  criteria: "",
  rootCause: "",
  impact: "",
  recommendation: "",
};

const SAMPLE_FINDING_DRAFT = {
  condition: "تم صرف 4 فواتير متطابقة القيمة والتاريخ لنفس المورد مرتين خلال الربع الثاني.",
  criteria: "تنص سياسة المشتريات والمدفوعات على إلزامية المطابقة الثلاثية ومنع تكرار الصرف.",
  rootCause: "اعتماد النظام على التطابق الحرفي التام لرقم الفاتورة مع إدخال مسافة إضافية وسداد إحدى النسختين كصرف مباشر.",
  impact: "تسرب نقدي مباشر بقيمة الفواتير المكررة وتعرض السيولة للخطر في حال تعثر الاسترداد.",
  recommendation: "تفعيل التحقق الآلي الذكي من المورد والمبلغ والتاريخ، وحظر الصرف المباشر بدون أمر شراء، واسترداد المبالغ.",
};

export default function InterviewQAExplorer({
  sectionNumber,
  sectionTitle,
  sectionSubtitle,
  items,
  activeSector,
  onNavigateToAchievements,
}: InterviewQAExplorerProps) {
  const [searchQuery, setSearchQuery] = useState<string>("");

  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [showSectionHelper, setShowSectionHelper] = useState<boolean>(false);
  const [openDetailById, setOpenDetailById] = useState<Record<string, DetailPanelKey>>({});
  const [revealedFollowUpById, setRevealedFollowUpById] = useState<Record<string, boolean>>({});

  const [findingDraftsBySector, setFindingDraftsBySector] = useState<
    Record<string, FindingDraftFields>
  >(() => {
    try {
      const saved = localStorage.getItem(SEC9_FINDING_DRAFTS_STORAGE_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const findingDraft = findingDraftsBySector[activeSector.id] || EMPTY_FINDING_DRAFT;

  const setFindingDraft = (
    updater:
      | FindingDraftFields
      | ((prev: FindingDraftFields) => FindingDraftFields)
  ) => {
    setFindingDraftsBySector((prev) => {
      const current = prev[activeSector.id] || EMPTY_FINDING_DRAFT;
      const nextValue = typeof updater === "function" ? updater(current) : updater;
      return { ...prev, [activeSector.id]: nextValue };
    });
  };

  useEffect(() => {
    try {
      localStorage.setItem(
        SEC9_FINDING_DRAFTS_STORAGE_KEY,
        JSON.stringify(findingDraftsBySector)
      );
    } catch {
      // ignore storage errors
    }
  }, [findingDraftsBySector]);

  // عند الانتقال لقسم أسئلة جديد، أعد ضبط الفلاتر والبحث
  useEffect(() => {
    setSearchQuery("");
    setShowSectionHelper(false);
    setOpenDetailById({});
    setRevealedFollowUpById({});
  }, [sectionNumber, items, activeSector.id]);

  const filteredItems = useMemo(() => {
    const q = normalizeArabicQuery(searchQuery);
    if (!q) return items;
    return items.filter(
      (i) =>
        normalizeArabicQuery(i.question).includes(q) ||
        normalizeArabicQuery(i.topicTitle).includes(q) ||
        normalizeArabicQuery(i.threeDimensions.whatIKnow).includes(q) ||
        normalizeArabicQuery(i.threeDimensions.howIApplyIt).includes(q) ||
        normalizeArabicQuery(i.threeDimensions.valueAdded).includes(q) ||
        normalizeArabicQuery(i.followUpQuestion).includes(q)
    );
  }, [items, searchQuery]);

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleDetailPanel = (id: string, panel: Exclude<DetailPanelKey, "none">) => {
    setOpenDetailById((prev) => ({
      ...prev,
      [id]: prev[id] === panel ? "none" : panel,
    }));
  };

  const handleCopyFindingDraft = async () => {
    const compiled = [
      `1. الحالة أو الوضع القائم: ${findingDraft.condition || "—"}`,
      `2. المعيار أو المتطلب: ${findingDraft.criteria || "—"}`,
      `3. السبب الجذري: ${findingDraft.rootCause || "—"}`,
      `4. الأثر أو المخاطر: ${findingDraft.impact || "—"}`,
      `5. التوصية أو الإجراء التصحيحي: ${findingDraft.recommendation || "—"}`,
    ].join("\n\n");
    try {
      await navigator.clipboard.writeText(compiled);
      toast.success("تم نسخ صياغة الملاحظة الخماسية إلى الحافظة");
    } catch {
      toast.error("تعذر النسخ التلقائي");
    }
  };

  return (
    <div className="space-y-5" dir="rtl">
      {/* ترويسة القسم */}
      <Card className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-card via-card to-primary/[0.04] p-5 sm:p-6 shadow-sm before:content-[''] before:absolute before:inset-x-0 before:top-0 before:h-1.5 before:bg-gradient-to-r before:from-primary/30 before:via-primary before:to-primary/30">
        <div className="flex items-start justify-between flex-wrap gap-4">
          <div className="flex items-start gap-3.5 min-w-0 flex-1">
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-xl bg-primary/10 text-primary flex items-center justify-center border border-primary/20 shrink-0 mt-0.5">
              <BookOpen className="w-5 h-5" />
            </div>
            <div className="space-y-2 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge className="bg-primary/10 text-primary border border-primary/25 font-black text-sm px-3 py-1 hover:bg-primary/15 gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
                  <span>تدريب تفاعلي</span>
                </Badge>
                <Badge
                  variant="outline"
                  className="text-sm font-bold px-3 py-1 border-info/30 bg-info/10 text-foreground gap-1.5"
                >
                  <Building2 className="w-4 h-4 text-info" />
                  <span>مُخصّص لـ: {activeSector.title}</span>
                </Badge>
              </div>
              <h3 className="text-lg sm:text-xl font-black text-foreground">{sectionTitle}</h3>
              <p className="text-sm sm:text-base text-muted-foreground leading-[1.8]">
                {sectionSubtitle}
              </p>
            </div>
          </div>

          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={() => printInterviewSectionQA(activeSector, sectionTitle, filteredItems)}
            className="h-9 text-sm font-black gap-2 rounded-xl bg-card hover:bg-accent/50 border-primary/30 text-foreground cursor-pointer print:hidden shrink-0"
          >
            <Printer className="w-4 h-4 text-primary" />
            <span>طباعة / PDF أسئلة المحور ({filteredItems.length})</span>
          </Button>
        </div>

        {/* شريط البحث السريع داخل أسئلة المحور */}
        <div className="mt-4 pt-4 border-t border-border/70 flex items-center gap-3 flex-wrap print:hidden">
          <div className="relative flex-1 min-w-[240px] flex items-center">
            <Search className="w-4 h-4 text-muted-foreground absolute right-3 pointer-events-none" />
            <Input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ابحث في الأسئلة والإجابات الاحترافية لهذا المحور..."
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
          <Badge variant="outline" className="text-xs sm:text-sm font-black px-3 py-1 bg-card">
            {filteredItems.length} من {items.length} سؤال
          </Badge>
        </div>
      </Card>

      {/* جسر ربط القسم العاشر (الأسئلة السلوكية) بقسم الإنجازات المهنية */}
      {sectionNumber === 10 && onNavigateToAchievements && (
        <Card className="p-4 sm:p-5 border border-warning/30 bg-warning/10 rounded-2xl flex items-center justify-between flex-wrap gap-4 shadow-2xs">
          <div className="flex items-start gap-3">
            <Award className="w-5 h-5 text-warning shrink-0 mt-1" />
            <div className="space-y-1">
              <h4 className="text-base sm:text-lg font-black text-foreground">
                اربط إجاباتك السلوكية بإنجازاتك المهنية الموثقة في {activeSector.title}
              </h4>
              <p className="text-sm sm:text-base text-foreground/90 leading-[1.8]">
                جهّز أمثلتك الواقعية بهيكل التحدي والإجراء والنتيجة من قسم الإنجازات المهنية لتدعيم إجاباتك السلوكية بثقة وصدق.
              </p>
            </div>
          </div>
          <Button
            type="button"
            size="sm"
            variant="outline"
            onClick={onNavigateToAchievements}
            className="text-sm font-black px-3 py-1 gap-1.5 bg-card hover:bg-accent text-foreground border-warning/30"
          >
            <span>فتح قسم الإنجازات المهنية</span>
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Card>
      )}

      {/* تنبيه خاص بالقسم الثامن: الفرق بين الاشتباه والإثبات (مطوي عند الطلب) */}
      {sectionNumber === 8 && (
        <Card className="p-4 sm:p-5 border border-destructive/30 bg-destructive/10 rounded-2xl space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2 text-destructive">
              <ShieldAlert className="w-5 h-5 shrink-0 text-destructive" />
              <h4 className="text-base sm:text-lg font-black text-destructive">
                {FRAUD_SUSPICION_VS_PROOF_GUIDE.title}
              </h4>
            </div>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setShowSectionHelper((v) => !v)}
              className="text-sm font-black px-3 py-1 gap-1.5 bg-card hover:bg-destructive/10 text-foreground border-destructive/30 print:hidden"
            >
              {showSectionHelper ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
              <span>{showSectionHelper ? "إخفاء الدليل" : "عرض الدليل السريع"}</span>
            </Button>
          </div>
          <div className={cn("space-y-4", !showSectionHelper && "hidden print:block")}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="p-4 rounded-xl bg-card border border-destructive/30 space-y-1.5">
                <span className="font-black text-destructive text-sm sm:text-base block">
                  1. الاشتباه (Suspicion / Red Flag):
                </span>
                <p className="text-sm sm:text-base text-foreground/90 leading-[1.8]">
                  {FRAUD_SUSPICION_VS_PROOF_GUIDE.suspicionDefinition}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-card border border-primary/25 space-y-1.5">
                <span className="font-black text-primary text-sm sm:text-base block">
                  2. الإثبات (Proof / Substantiated Evidence):
                </span>
                <p className="text-sm sm:text-base text-foreground/90 leading-[1.8]">
                  {FRAUD_SUSPICION_VS_PROOF_GUIDE.proofDefinition}
                </p>
              </div>
            </div>
            <div className="p-4 rounded-xl bg-card border border-destructive/30 space-y-2">
              <span className="text-sm sm:text-base font-black text-foreground block">
                حدود المراجع الداخلي عند رصد شبهة احتيال:
              </span>
              <ul className="space-y-1.5 text-sm sm:text-base text-foreground/85 leading-[1.8] list-disc pr-5">
                {FRAUD_SUSPICION_VS_PROOF_GUIDE.auditorBoundary.map((b, idx) => (
                  <li key={idx}>{b}</li>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      )}

      {/* أداة تفاعلية لصياغة الملاحظة في القسم التاسع (مطوية عند الطلب) */}
      {sectionNumber === 9 && (
        <Card className="p-4 sm:p-5 border border-info/30 bg-info/10 rounded-2xl space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="w-5 h-5 text-info shrink-0" />
              <h4 className="text-base sm:text-lg font-black text-foreground">
                ورشة التدريب التفاعلية: صياغة ملاحظة مراجعة بالهيكل الخماسي الإلزامي
              </h4>
            </div>
            <div className="flex items-center gap-2 flex-wrap print:hidden">
              {showSectionHelper && (
                <>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      const sectorFinding = activeSector.realisticFindings[0];
                      if (sectorFinding) {
                        setFindingDraft({
                          condition: sectorFinding.condition,
                          criteria: sectorFinding.criteria,
                          rootCause: sectorFinding.rootCause,
                          impact: sectorFinding.impact,
                          recommendation: sectorFinding.recommendation,
                        });
                      } else {
                        setFindingDraft(SAMPLE_FINDING_DRAFT);
                      }
                    }}
                    className="gap-1.5 text-sm font-bold px-3 py-1 bg-card hover:bg-accent"
                  >
                    <Sparkles className="w-4 h-4 text-warning" />
                    <span>تعبئة مثال من {activeSector.title}</span>
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setFindingDraft({ condition: "", criteria: "", rootCause: "", impact: "", recommendation: "" })
                    }
                    className="gap-1.5 text-sm font-bold px-3 py-1 bg-card hover:bg-accent"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>مسح</span>
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleCopyFindingDraft}
                    className="gap-1.5 text-sm font-bold px-3 py-1 bg-card hover:bg-accent"
                  >
                    <Copy className="w-4 h-4" />
                    <span>نسخ الملاحظة المجمّعة</span>
                  </Button>
                </>
              )}
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setShowSectionHelper((v) => !v)}
                className="text-sm font-black px-3 py-1 gap-1.5 bg-card hover:bg-info/10 text-foreground border-info/30"
              >
                {showSectionHelper ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                <span>{showSectionHelper ? "إخفاء الورشة" : "افتح الورشة التفاعلية"}</span>
              </Button>
            </div>
          </div>
          {showSectionHelper && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 animate-in fade-in duration-150">
              <div className="space-y-1.5">
                <label className="text-sm font-black text-foreground block">
                  1. الحالة أو الوضع القائم (Condition)
                </label>
                <Input
                  value={findingDraft.condition}
                  onChange={(e) => setFindingDraft((p) => ({ ...p, condition: e.target.value }))}
                  placeholder="مثال: تم صرف 4 فواتير مكررة خلال الربع الثاني..."
                  className="bg-card text-sm sm:text-base leading-[1.8]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-black text-foreground block">
                  2. المعيار أو المتطلب (Criteria)
                </label>
                <Input
                  value={findingDraft.criteria}
                  onChange={(e) => setFindingDraft((p) => ({ ...p, criteria: e.target.value }))}
                  placeholder="مثال: تنص سياسة المشتريات بند 4.2 على المطابقة الثلاثية..."
                  className="bg-card text-sm sm:text-base leading-[1.8]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-black text-foreground block">
                  3. السبب الجذري (Root Cause)
                </label>
                <Input
                  value={findingDraft.rootCause}
                  onChange={(e) => setFindingDraft((p) => ({ ...p, rootCause: e.target.value }))}
                  placeholder="مثال: تعطيل التحقق الآلي لتكرار الفاتورة عند اختلاف المسافات..."
                  className="bg-card text-sm sm:text-base leading-[1.8]"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-sm font-black text-foreground block">
                  4. الأثر أو المخاطر (Impact / Risk)
                </label>
                <Input
                  value={findingDraft.impact}
                  onChange={(e) => setFindingDraft((p) => ({ ...p, impact: e.target.value }))}
                  placeholder="مثال: تسرب نقدي مباشر وتأثر السيولة..."
                  className="bg-card text-sm sm:text-base leading-[1.8]"
                />
              </div>
              <div className="space-y-1.5 md:col-span-2">
                <label className="text-sm font-black text-foreground block">
                  5. التوصية أو الإجراء التصحيحي (Recommendation)
                </label>
                <Input
                  value={findingDraft.recommendation}
                  onChange={(e) => setFindingDraft((p) => ({ ...p, recommendation: e.target.value }))}
                  placeholder="مثال: تفعيل المنع الآلي للتحقق الجزئي واسترداد المبالغ..."
                  className="bg-card text-sm sm:text-base leading-[1.8]"
                />
              </div>
            </div>
          )}
        </Card>
      )}

      {/* قائمة الأسئلة المنظمة: السؤال ← الإجابة النموذجية ← التطبيق القطاعي ← سؤال المتابعة وإجابته */}
      <div className="space-y-5">
        {filteredItems.length === 0 ? (
          <Card className="p-8 rounded-2xl border border-dashed border-border bg-card text-center space-y-3">
            <p className="text-base font-black text-foreground">
              لا توجد أسئلة مطابقة لبحثك في هذا المحور
            </p>
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setSearchQuery("")}
              className="rounded-xl text-sm font-black cursor-pointer"
            >
              إعادة عرض كل الأسئلة ({items.length})
            </Button>
          </Card>
        ) : null}
        {filteredItems.map((item) => {
          const originalIdx = items.findIndex((x) => x.id === item.id);
          const displayNum = originalIdx >= 0 ? originalIdx + 1 : 1;
          const isAnswerVisible = Boolean(revealedIds[item.id]);
          const sectorApp = getSectorApplicationForQA(item, activeSector);
          const followUpAnswer = getFollowUpModelAnswer(item.id);
          const activeDetail: DetailPanelKey = openDetailById[item.id] || "none";
          const isFollowUpAnswerVisible = Boolean(revealedFollowUpById[item.id]);

          return (
            <Card
              key={item.id}
              className="p-5 sm:p-6 rounded-2xl border border-border bg-card shadow-2xs transition-all space-y-4"
            >
              {/* 1. بلوك السؤال */}
              <div
                className={cn(
                  "space-y-2.5",
                  isAnswerVisible && "border-b border-border pb-4"
                )}
              >
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant="secondary" className="font-mono font-black text-sm px-3 py-1 gap-1.5">
                    {isAnswerVisible && (
                      <span className="w-2 h-2 rounded-full bg-primary animate-pulse shrink-0" />
                    )}
                    <span>#{displayNum}</span>
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-sm font-bold px-3 py-1 border-primary/25 bg-success/10 text-foreground"
                  >
                    {item.topicTitle}
                  </Badge>
                  <Badge
                    variant="outline"
                    className="text-sm font-bold px-3 py-1 border-info/30 bg-info/10 text-foreground"
                  >
                    تطبيق: {activeSector.title}
                  </Badge>
                </div>
                <div className="space-y-1.5">
                  <span className="text-sm font-black text-primary flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-primary" />
                    <span>السؤال:</span>
                  </span>
                  <h4 className="text-base sm:text-lg font-black text-foreground leading-[1.8]">
                    {item.question}
                  </h4>
                </div>
              </div>

              <div className="pt-1 print:hidden">
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => toggleReveal(item.id)}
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

              {isAnswerVisible && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  {/* 2. زبدة الإجابة النموذجية الصريحة المتصلة مباشرةً أسفل السؤال */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-accent/50 border border-primary/20 space-y-4">
                    <div className="flex items-center justify-between flex-wrap gap-2 border-b border-primary/20 pb-3">
                      <span className="text-base sm:text-lg font-black text-foreground flex items-center gap-2">
                        <BookOpen className="w-5 h-5 text-primary" />
                        <span>الإجابة النموذجية (وفق المعايير المهنية)</span>
                      </span>
                      <Badge
                        variant="outline"
                        className="bg-card text-primary border-primary/25 text-sm font-bold px-3 py-1"
                      >
                        ثلاثية الإقناع
                      </Badge>
                    </div>

                    <div className="space-y-3 text-sm sm:text-base text-foreground/85 leading-[1.8]">
                      <div className="p-4 rounded-xl bg-card border border-primary/20 space-y-1.5">
                        <span className="font-black text-primary flex items-center gap-1.5 text-sm sm:text-base">
                          <BookOpen className="w-4 h-4 text-primary" />
                          <span>أولاً — التأصيل والمفهوم المهني (ماذا أعرف؟):</span>
                        </span>
                        <p className="leading-[1.8]">{item.threeDimensions.whatIKnow}</p>
                      </div>

                      <div className="p-4 rounded-xl bg-card border border-info/30 space-y-1.5">
                        <span className="font-black text-foreground flex items-center gap-1.5 text-sm sm:text-base">
                          <Target className="w-4 h-4 text-info" />
                          <span>ثانياً — التطبيق العملي ومنهجية الفحص (كيف أطبقه؟):</span>
                        </span>
                        <p className="leading-[1.8]">{item.threeDimensions.howIApplyIt}</p>
                      </div>

                      <div className="p-4 rounded-xl bg-card border border-primary/25 space-y-1.5">
                        <span className="font-black text-primary flex items-center gap-1.5 text-sm sm:text-base">
                          <Sparkles className="w-4 h-4 text-primary" />
                          <span>ثالثاً — القيمة المضافة للمؤسسة (ما الأثر المتحقق؟):</span>
                        </span>
                        <p className="leading-[1.8]">{item.threeDimensions.valueAdded}</p>
                      </div>
                    </div>

                    {item.roleBoundaryNote && (
                      <div className="p-3.5 rounded-xl bg-info/10 border border-info/30 flex items-start gap-2.5 text-sm sm:text-base text-foreground/90 leading-[1.8]">
                        <Scale className="w-4 h-4 text-info shrink-0 mt-1" />
                        <div>
                          <span className="font-black text-foreground">حدود المسؤولية المهنية: </span>
                          <span>{item.roleBoundaryNote}</span>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* شريط التعمق عند الطلب */}
                  <div className="p-3.5 rounded-xl bg-secondary/50 border border-border flex items-center gap-2 flex-wrap print:hidden">
                    <span className="text-sm font-black text-foreground ml-1">تعمّق عند الطلب:</span>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => toggleDetailPanel(item.id, "sector")}
                      className={cn(
                        "text-sm font-bold px-3 py-1 gap-1.5 bg-card",
                        activeDetail === "sector" &&
                          "bg-warning/10 border-warning/30 text-foreground font-black"
                      )}
                    >
                      <FileSearch className="w-4 h-4 text-warning" />
                      <span>التطبيق والأدلة في {activeSector.title}</span>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => toggleDetailPanel(item.id, "followup")}
                      className={cn(
                        "text-sm font-bold px-3 py-1 gap-1.5 bg-card",
                        activeDetail === "followup" &&
                          "bg-info/10 border-info/30 text-foreground font-black"
                      )}
                    >
                      <Lightbulb className="w-4 h-4 text-info" />
                      <span>سؤال المتابعة المفاجئ</span>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => toggleDetailPanel(item.id, "flags")}
                      className={cn(
                        "text-sm font-bold px-3 py-1 gap-1.5 bg-card",
                        activeDetail === "flags" &&
                          "bg-success/10 border-primary/25 text-foreground font-black"
                      )}
                    >
                      <AlertTriangle className="w-4 h-4 text-primary" />
                      <span>تقييم المحاور (قوة / أخطاء)</span>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => toggleDetailPanel(item.id, "all")}
                      className={cn(
                        "text-sm font-bold px-3 py-1 bg-card",
                        activeDetail === "all" &&
                          "bg-accent/50 border-primary/20 text-foreground font-black"
                      )}
                    >
                      عرض الكل
                    </Button>
                  </div>

                  {/* 3. التطبيق العملي المخصّص للقطاع المختار */}
                  <div
                    className={cn(
                      "p-4 sm:p-5 rounded-xl bg-warning/10 border border-warning/30 space-y-3 animate-in fade-in duration-150",
                      !(activeDetail === "sector" || activeDetail === "all") && "hidden print:block"
                    )}
                  >
                    <div className="flex items-center gap-2 text-sm sm:text-base font-black text-foreground">
                      <FileSearch className="w-4 h-4 text-warning" />
                      <span>التطبيق العملي والأدلة — {sectorApp.sectorLabel}</span>
                    </div>
                    <p className="text-sm sm:text-base text-foreground/90 leading-[1.8]">
                      {sectorApp.practicalExample}
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1 text-sm sm:text-base leading-[1.8]">
                      <div className="p-3.5 rounded-lg bg-card border border-warning/30 space-y-1.5">
                        <span className="font-black text-foreground block">
                          الأدلة والمستندات المطلوبة في {activeSector.title}:
                        </span>
                        <ul className="list-disc pr-5 space-y-1 text-foreground/85 leading-[1.8]">
                          {sectorApp.evidenceRequested.map((ev, i) => (
                            <li key={i}>{ev}</li>
                          ))}
                        </ul>
                      </div>
                      <div className="p-3.5 rounded-lg bg-card border border-warning/30 space-y-1.5">
                        <span className="font-black text-foreground block">اختبار المراجعة الميداني:</span>
                        <p className="text-foreground/85 leading-[1.8]">{sectorApp.auditTest}</p>
                      </div>
                    </div>
                  </div>

                  {/* 4. سؤال المتابعة المتوقع وإجابته التفاعلية */}
                  <div
                    className={cn(
                      "p-4 sm:p-5 rounded-xl bg-info/10 border border-info/30 space-y-3 text-sm sm:text-base leading-[1.8] animate-in fade-in duration-150",
                      !(activeDetail === "followup" || activeDetail === "all") && "hidden print:block"
                    )}
                  >
                    <div className="flex items-start justify-between flex-wrap gap-3">
                      <div className="space-y-1.5 flex-1 min-w-[220px]">
                        <span className="font-black text-foreground flex items-center gap-1.5 text-sm sm:text-base">
                          <Lightbulb className="w-4 h-4 text-info" />
                          <span>سؤال المتابعة المتوقع من المحاور:</span>
                        </span>
                        <p className="text-foreground font-black text-sm sm:text-base leading-[1.8]">
                          {item.followUpQuestion}
                        </p>
                      </div>
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        onClick={() =>
                          setRevealedFollowUpById((prev) => ({
                            ...prev,
                            [item.id]: !prev[item.id],
                          }))
                        }
                        className="text-sm font-black px-3 py-1 gap-1.5 bg-card hover:bg-info/10 text-foreground border-info/30 print:hidden"
                      >
                        {isFollowUpAnswerVisible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        <span>
                          {isFollowUpAnswerVisible ? "إخفاء الإجابة" : "اكشف الإجابة النموذجية لسؤال المتابعة"}
                        </span>
                      </Button>
                    </div>
                    <div
                      className={cn(
                        "p-4 rounded-lg bg-card border border-info/30 space-y-1.5",
                        !isFollowUpAnswerVisible && "hidden print:block"
                      )}
                    >
                      <span className="font-black text-primary block text-sm sm:text-base">
                        الإجابة النموذجية لسؤال المتابعة:
                      </span>
                      <p className="text-foreground/90 text-sm sm:text-base leading-[1.8]">{followUpAnswer}</p>
                    </div>
                  </div>

                  {/* 5. تقييم المحاور (عمودان متوازنان) */}
                  <div
                    className={cn(
                      "grid grid-cols-1 md:grid-cols-2 gap-3 text-sm sm:text-base leading-[1.8] animate-in fade-in duration-150",
                      !(activeDetail === "flags" || activeDetail === "all") && "hidden print:grid"
                    )}
                  >
                    <div className="p-4 rounded-xl bg-success/10 border border-primary/25 space-y-2">
                      <span className="font-black text-primary block">ما يبحث عنه المحاور (مؤشرات القوة):</span>
                      <ul className="list-disc pr-5 space-y-1 text-foreground/85 leading-[1.8]">
                        {item.greenFlags.map((g, i) => (
                          <li key={i}>{g}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 rounded-xl bg-destructive/10 border border-destructive/30 space-y-2">
                      <span className="font-black text-destructive flex items-center gap-1.5">
                        <AlertTriangle className="w-4 h-4 text-destructive" />
                        <span>أخطاء تُضعف المرشح (يجب تجنبها):</span>
                      </span>
                      <ul className="list-disc pr-5 space-y-1 text-foreground/90 leading-[1.8]">
                        {item.redFlags.map((r, i) => (
                          <li key={i}>{r}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
