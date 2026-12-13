// src/components/internal-audit/TraineeStudyNotebookModal.tsx
// Interactive Trainee Study Notebook & Scratchpad
// Allows trainees to document lessons learned, standards citations, case study reflections, and questions for AI Mentor.
// Persists seamlessly to localStorage.

import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  BookOpen,
  Save,
  Copy,
  Printer,
  RotateCcw,
  CheckCircle2,
  FileText,
  BrainCircuit,
  MessageSquare
} from "lucide-react";
import { toast } from "sonner";

interface TraineeStudyNotebookModalProps {
  isOpen: boolean;
  onClose: () => void;
  activeStageNumber: number;
  activeStageTitle: string;
  onOpenAiMentor?: () => void;
}

interface StageNotes {
  keyConcepts: string;
  caseStudyReflections: string;
  questionsForMentor: string;
  updatedAt: string;
}

const STORAGE_PREFIX = "ia_trainee_study_notes_v1_stage_";

export default function TraineeStudyNotebookModal({
  isOpen,
  onClose,
  activeStageNumber,
  activeStageTitle,
  onOpenAiMentor
}: TraineeStudyNotebookModalProps) {
  const [selectedStage, setSelectedStage] = useState<number>(activeStageNumber);
  const [activeTab, setActiveTab] = useState<"concepts" | "reflections" | "questions">("concepts");

  const [notes, setNotes] = useState<StageNotes>({
    keyConcepts: "",
    caseStudyReflections: "",
    questionsForMentor: "",
    updatedAt: ""
  });

  const [isSaved, setIsSaved] = useState<boolean>(true);

  // Sync stage when opened
  useEffect(() => {
    if (isOpen) {
      setSelectedStage(activeStageNumber);
    }
  }, [isOpen, activeStageNumber]);

  // Load notes for selected stage from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(`${STORAGE_PREFIX}${selectedStage}`);
      if (raw) {
        setNotes(JSON.parse(raw));
      } else {
        setNotes({
          keyConcepts: "",
          caseStudyReflections: "",
          questionsForMentor: "",
          updatedAt: ""
        });
      }
      setIsSaved(true);
    } catch {
      // ignore
    }
  }, [selectedStage]);

  const handleSave = () => {
    const updated = {
      ...notes,
      updatedAt: new Date().toLocaleDateString("ar-SA", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      })
    };
    try {
      localStorage.setItem(`${STORAGE_PREFIX}${selectedStage}`, JSON.stringify(updated));
      setNotes(updated);
      setIsSaved(true);
      toast.success(`تم حفظ مسودة وملاحظات المحطة ${selectedStage} بنجاح ✓`);
    } catch {
      toast.error("تعذر حفظ الملاحظات في المتصفح");
    }
  };

  const handleCopyAll = () => {
    const text = `=== دفتر ملاحظات المتدرب - المحطة ${selectedStage} ===
التاريخ: ${notes.updatedAt || "مسودة جديدة"}

[1. ملخص المعايير والمفاهيم الجوهرية المستفادة]:
${notes.keyConcepts || "لا توجد ملاحظات مدونة"}

[2. استنتاجات الحالة العملية وفحص الضوابط]:
${notes.caseStudyReflections || "لا توجد ملاحظات مدونة"}

[3. تساؤلات واستفسارات للمرشد الرقابي الذكي]:
${notes.questionsForMentor || "لا توجد ملاحظات مدونة"}
`;
    navigator.clipboard.writeText(text);
    toast.success("تم نسخ كامل ملاحظات المحطة إلى الحافظة بنجاح ✓");
  };

  const handleResetCurrentStage = () => {
    if (confirm("هل أنت متأكد من مسح ملاحظات هذه المحطة؟")) {
      const empty = {
        keyConcepts: "",
        caseStudyReflections: "",
        questionsForMentor: "",
        updatedAt: ""
      };
      setNotes(empty);
      try {
        localStorage.removeItem(`${STORAGE_PREFIX}${selectedStage}`);
      } catch {
        // ignore
      }
      setIsSaved(true);
      toast.info("تمت إعادة ضبط ملاحظات المحطة");
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-3xl w-[95vw] p-0 overflow-hidden rounded-3xl border border-border/80 bg-card shadow-2xl font-sans" dir="rtl">
        {/* Header */}
        <div className="bg-gradient-to-r from-card via-card to-primary/10 p-5 md:p-6 border-b border-border/80 space-y-3">
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/15 text-primary border border-primary/25">
                <BookOpen className="w-5 h-5" />
              </span>
              <div>
                <DialogTitle className="text-lg md:text-xl font-black text-foreground flex items-center gap-2">
                  <span>دفتر مسودات وملاحظات المتدرب الذكي</span>
                  <Badge variant="outline" className="text-xs font-mono border-primary/30 text-primary bg-primary/5">
                    Trainee Workbook
                  </Badge>
                </DialogTitle>
                <DialogDescription className="text-xs sm:text-sm text-muted-foreground mt-0.5">
                  مساحتك الشخصية الآمنة لتدوين الدروس المستفادة، وصياغة الضوابط، وتجهيز أسئلة المرشد الرقابي
                </DialogDescription>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              {notes.updatedAt && (
                <span className="text-[11px] font-mono text-muted-foreground bg-secondary/80 px-2 py-1 rounded-lg border border-border/60">
                  آخر حفظ: {notes.updatedAt}
                </span>
              )}
            </div>
          </div>

          {/* Stage Selector Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto scrollbar-none pt-1">
            <span className="text-xs font-bold text-muted-foreground shrink-0 pl-1">اختر المحطة:</span>
            {Array.from({ length: 11 }, (_, i) => i + 1).map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setSelectedStage(num)}
                className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer shrink-0 border ${
                  selectedStage === num
                    ? "bg-primary text-primary-foreground border-primary font-black shadow-xs"
                    : "bg-secondary/60 text-muted-foreground border-border/70 hover:text-foreground hover:bg-secondary"
                }`}
              >
                المحطة {num}
              </button>
            ))}
          </div>
        </div>

        {/* Content Body */}
        <div className="p-5 md:p-6 space-y-4 max-h-[65vh] overflow-y-auto">
          {/* Tabs Switcher */}
          <div className="grid grid-cols-3 gap-2 p-1 bg-secondary/50 rounded-2xl border border-border/80">
            <button
              type="button"
              onClick={() => setActiveTab("concepts")}
              className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === "concepts"
                  ? "bg-card text-foreground shadow-xs font-black border border-border/80"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <FileText className="w-4 h-4 text-primary" />
              <span>1. المعايير والمفاهيم</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("reflections")}
              className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === "reflections"
                  ? "bg-card text-foreground shadow-xs font-black border border-border/80"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <BrainCircuit className="w-4 h-4 text-warning" />
              <span>2. استنتاجات الحالة العملية</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab("questions")}
              className={`py-2 px-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                activeTab === "questions"
                  ? "bg-card text-foreground shadow-xs font-black border border-border/80"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              <MessageSquare className="w-4 h-4 text-info" />
              <span>3. أسئلة للمرشد الذكي</span>
            </button>
          </div>

          {/* Active Tab Panel */}
          {activeTab === "concepts" && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs sm:text-sm font-bold text-foreground flex items-center gap-1.5">
                  <span>أهم 3 مفاهيم ومعايير GIAS 2024 التي استوعبتها في المحطة {selectedStage}:</span>
                </label>
                <span className="text-[11px] text-muted-foreground">حفظ فوري في جهازك</span>
              </div>
              <Textarea
                value={notes.keyConcepts}
                onChange={(e) => {
                  setNotes({ ...notes, keyConcepts: e.target.value });
                  setIsSaved(false);
                }}
                rows={7}
                placeholder="مثال: استوعبت اليوم الفرق بين التبعية الوظيفية والإدارية، وشروط الميثاق المعتمد، ومتطلبات معيار GIAS 8.1..."
                className="bg-secondary/30 rounded-2xl border-border/80 text-sm leading-relaxed p-4 focus:ring-1 focus:ring-primary"
              />
            </div>
          )}

          {activeTab === "reflections" && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs sm:text-sm font-bold text-foreground flex items-center gap-1.5">
                  <BrainCircuit className="w-4 h-4 text-warning" />
                  <span>تحليلك الشخصي لحالة التدريب العملية في المحطة {selectedStage}:</span>
                </label>
                <span className="text-[11px] text-muted-foreground">صياغة بأسلوبك الخاص</span>
              </div>
              <Textarea
                value={notes.caseStudyReflections}
                onChange={(e) => {
                  setNotes({ ...notes, caseStudyReflections: e.target.value });
                  setIsSaved(false);
                }}
                rows={7}
                placeholder="دون ملاحظاتك: ما هو السبب الجذري الذي اكتشفته في سيناريو الشركة؟ وما هو الضابط الرقابي الذي كنت ستفرضه لو كنت رئيس فريق المراجعة؟"
                className="bg-secondary/30 rounded-2xl border-border/80 text-sm leading-relaxed p-4 focus:ring-1 focus:ring-warning"
              />
            </div>
          )}

          {activeTab === "questions" && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-xs sm:text-sm font-bold text-foreground flex items-center gap-1.5">
                  <MessageSquare className="w-4 h-4 text-info" />
                  <span>تساؤلات ونقاط غامضة ترغب في طرحها على المرشد الرقابي (AI Mentor):</span>
                </label>
                {onOpenAiMentor && (
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      handleSave();
                      onOpenAiMentor();
                    }}
                    className="h-7 text-xs font-bold gap-1 border-primary/30 text-primary hover:bg-primary/10"
                  >
                    <span>فتح المرشد الرقابي الآن</span>
                  </Button>
                )}
              </div>
              <Textarea
                value={notes.questionsForMentor}
                onChange={(e) => {
                  setNotes({ ...notes, questionsForMentor: e.target.value });
                  setIsSaved(false);
                }}
                rows={7}
                placeholder="سجل هنا أي استفسار حول المعايير أو الصعوبات التي واجهتك، ثم انقر زر فتح المرشد الرقابي لمناقشتها فوراً..."
                className="bg-secondary/30 rounded-2xl border-border/80 text-sm leading-relaxed p-4 focus:ring-1 focus:ring-info"
              />
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="bg-secondary/40 p-4 md:p-5 border-t border-border/80 flex items-center justify-between flex-wrap gap-2.5">
          <div className="flex items-center gap-2">
            <Button
              type="button"
              onClick={handleSave}
              className="bg-primary text-primary-foreground hover:bg-primary/90 text-sm font-bold gap-2 h-10 px-5 rounded-xl cursor-pointer shadow-xs"
            >
              <Save className="w-4 h-4" />
              <span>{isSaved ? "محفوظ ✓" : "حفظ الملاحظات"}</span>
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={handleCopyAll}
              className="text-xs sm:text-sm font-bold gap-1.5 h-10 px-3.5 rounded-xl border-border/80 hover:bg-secondary cursor-pointer"
            >
              <Copy className="w-3.5 h-3.5" />
              <span>نسخ كل الملاحظات</span>
            </Button>
          </div>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              onClick={handleResetCurrentStage}
              className="text-xs text-muted-foreground hover:text-destructive h-10 px-3 rounded-xl cursor-pointer"
              title="مسح ملاحظات هذه المحطة"
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </Button>

            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="text-xs sm:text-sm font-bold h-10 px-4 rounded-xl border-border/80 hover:bg-secondary cursor-pointer"
            >
              إغلاق
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
