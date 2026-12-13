import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  AlertCircle,
  UserCheck,
  ArrowRight,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  FileText,
  Calendar,
  ShieldCheck,
  HelpCircle,
  ExternalLink
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { useLanguage } from "@/contexts/LanguageContext";

export interface WorkflowStageItem {
  id: string;
  stageNumber: number;
  stageNameAr: string;
  stageNameEn: string;
  status: "COMPLETED" | "CURRENT" | "UPCOMING";
  completedDate?: string;
}

export interface IncompleteRequirement {
  id: string;
  titleAr: string;
  titleEn: string;
  isMandatory: boolean;
  completed: boolean;
  assignedToAr: string;
  assignedToEn: string;
}

export interface WorkflowStageGuideProps {
  engagementCode?: string;
  engagementTitleAr?: string;
  engagementTitleEn?: string;
  currentStageNumber?: number;
  stages?: WorkflowStageItem[];
  nextStepTitleAr?: string;
  nextStepTitleEn?: string;
  nextStepDescriptionAr?: string;
  nextStepDescriptionEn?: string;
  responsiblePersonAr?: string;
  responsiblePersonEn?: string;
  responsibleRoleAr?: string;
  responsibleRoleEn?: string;
  dueDate?: string;
  incompleteRequirements?: IncompleteRequirement[];
  onTakeAction?: () => void;
  actionButtonLabelAr?: string;
  actionButtonLabelEn?: string;
}

const DEFAULT_STAGES: WorkflowStageItem[] = [
  { id: "S1", stageNumber: 1, stageNameAr: "التخطيط والنطاق", stageNameEn: "Planning & Scoping", status: "COMPLETED", completedDate: "10-10-2024" },
  { id: "S2", stageNumber: 2, stageNameAr: "تقييم المخاطر الميداني", stageNameEn: "Field Risk Assessment", status: "COMPLETED", completedDate: "12-10-2024" },
  { id: "S3", stageNumber: 3, stageNameAr: "الاختبار الميداني والضوابط", stageNameEn: "Fieldwork & Testing", status: "CURRENT" },
  { id: "S4", stageNumber: 4, stageNameAr: "صياغة الملاحظات والتوصيات", stageNameEn: "Findings & Recommendations", status: "UPCOMING" },
  { id: "S5", stageNumber: 5, stageNameAr: "التقرير النهائي والمتابعة", stageNameEn: "Reporting & Follow-up", status: "UPCOMING" },
];

const DEFAULT_REQUIREMENTS: IncompleteRequirement[] = [
  { id: "R1", titleAr: "إرفاق عينة أوامر الصرف المعتمدة (25 عينة)", titleEn: "Attach approved payment vouchers (25 samples)", isMandatory: true, completed: true, assignedToAr: "فهد القحطاني", assignedToEn: "Fahad Al-Qahtani" },
  { id: "R2", titleAr: "مطابقة أسقف الصلاحيات مع مصفوفة DoA المعتمدة", titleEn: "Reconcile approval thresholds with DoA matrix", isMandatory: true, completed: false, assignedToAr: "فهد القحطاني", assignedToEn: "Fahad Al-Qahtani" },
  { id: "R3", titleAr: "استلام إفادة إدارة تقنية المعلومات بشأن صلاحيات ERP", titleEn: "Receive IT response on ERP administrative privileges", isMandatory: true, completed: false, assignedToAr: "م. خالد السالم", assignedToEn: "Eng. Khalid Al-Salem" },
  { id: "R4", titleAr: "توقيع مراجع النظير الثاني على ورقة العمل", titleEn: "Second peer-reviewer signoff on workpaper", isMandatory: false, completed: false, assignedToAr: "نورة الدوسري", assignedToEn: "Noura Al-Dossary" },
];

export const WorkflowStageGuide: React.FC<WorkflowStageGuideProps> = ({
  engagementCode = "ENG-2024-08",
  engagementTitleAr = "مراجعة كفاءة ضوابط المشتريات وسلاسل الإمداد",
  engagementTitleEn = "Procurement & Supply Chain Controls Review",
  currentStageNumber = 3,
  stages = DEFAULT_STAGES,
  nextStepTitleAr = "مطابقة أسقف صلاحيات الصرف واستلام إفادة تقنية المعلومات",
  nextStepTitleEn = "Reconcile payment thresholds & receive IT administration response",
  nextStepDescriptionAr = "المطلوب استكمال فحص عينات الشراء التي تجاوزت 500,000 ريال والتحقق من موافقة صاحب الصلاحية المعتمد قبل انتقال المهمة لمرحلة صياغة النتائج.",
  nextStepDescriptionEn = "Complete testing for purchase orders exceeding SAR 500,000 and verify authorized signer approvals before advancing engagement to findings stage.",
  responsiblePersonAr = "فهد بن عبدالله القحطاني",
  responsiblePersonEn = "Fahad Al-Qahtani",
  responsibleRoleAr = "مراجع أول - رئيس فريق المهمة",
  responsibleRoleEn = "Senior Auditor - Team Lead",
  dueDate = "2024-10-22",
  incompleteRequirements = DEFAULT_REQUIREMENTS,
  onTakeAction,
  actionButtonLabelAr = "مباشرة الخطوة التالية الآن",
  actionButtonLabelEn = "Execute Next Step Now",
}) => {
  const { language, isRTL, t } = useLanguage();
  const [requirements, setRequirements] = useState(incompleteRequirements);
  const [isExpanded, setIsExpanded] = useState(true);

  const completedCount = requirements.filter((r) => r.completed).length;
  const totalCount = requirements.length;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  const toggleReq = (id: string) => {
    setRequirements((prev) =>
      prev.map((r) => (r.id === id ? { ...r, completed: !r.completed } : r))
    );
  };

  const currentStage = stages.find((s) => s.stageNumber === currentStageNumber) || stages[2];

  return (
    <Card className="border-border bg-card shadow-sm overflow-hidden" dir={isRTL ? "rtl" : "ltr"}>
      {/* Top Banner / Progress Header */}
      <div className="bg-secondary/40 border-b border-border p-3 sm:p-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="font-mono text-xs border-primary/30 text-primary bg-primary/5">
                {engagementCode}
              </Badge>
              <Badge variant="secondary" className="text-xs font-semibold">
                {isRTL ? currentStage.stageNameAr : currentStage.stageNameEn}
              </Badge>
              <span className="text-xs text-muted-foreground">
                ({isRTL ? `المرحلة ${currentStageNumber} من ${stages.length}` : `Stage ${currentStageNumber} of ${stages.length}`})
              </span>
            </div>
            <h3 className="text-base font-bold text-foreground">
              {isRTL ? engagementTitleAr : engagementTitleEn}
            </h3>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-xs text-muted-foreground hover:text-foreground h-8 gap-1"
            >
              <span>{isExpanded ? (isRTL ? "طي التفاصيل" : "Collapse") : (isRTL ? "عرض الإرشادات" : "Expand")}</span>
              {isExpanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </Button>
            {onTakeAction && (
              <Button
                size="sm"
                onClick={onTakeAction}
                className="text-xs font-bold bg-primary text-primary-foreground h-8 shadow-xs"
              >
                <span>{isRTL ? actionButtonLabelAr : actionButtonLabelEn}</span>
                {isRTL ? <ArrowLeft className="h-3.5 w-3.5 mr-1" /> : <ArrowRight className="h-3.5 w-3.5 ml-1" />}
              </Button>
            )}
          </div>
        </div>

        {/* Visual Stage Progress Breadcrumb */}
        <div className="mt-4 pt-3 border-t border-border/60">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {stages.map((st) => {
              const isPast = st.status === "COMPLETED";
              const isCurrent = st.status === "CURRENT";
              return (
                <div
                  key={st.id}
                  className={`p-2 rounded-xl border text-center transition-all ${
                    isCurrent
                      ? "border-primary bg-primary/10 shadow-xs"
                      : isPast
                      ? "border-border bg-secondary/60 text-muted-foreground"
                      : "border-border/40 bg-muted/20 text-muted-foreground/60"
                  }`}
                >
                  <div className="flex items-center justify-center gap-1.5 mb-1">
                    {isPast ? (
                      <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                    ) : isCurrent ? (
                      <Clock className="h-3.5 w-3.5 text-primary animate-pulse" />
                    ) : (
                      <div className="h-2 w-2 rounded-full bg-muted-foreground/30" />
                    )}
                    <span className="text-[10px] font-bold">
                      {isRTL ? `مرحلة ${st.stageNumber}` : `Stage ${st.stageNumber}`}
                    </span>
                  </div>
                  <p className="text-xs font-bold truncate">
                    {isRTL ? st.stageNameAr : st.stageNameEn}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Expanded Workflow Detail Panels */}
      {isExpanded && (
        <CardContent className="p-4 sm:p-5 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            
            {/* Panel 1: Next Step & Clear Guidance */}
            <div className="p-4 rounded-2xl bg-secondary/30 border border-border space-y-2 md:col-span-1">
              <div className="flex items-center justify-between text-xs font-bold text-primary">
                <span className="flex items-center gap-1.5">
                  {isRTL ? "الخطوة التالية الموصى بها" : "Recommended Next Step"}
                </span>
                <Badge variant="outline" className="text-[10px] border-primary/30 text-primary">
                  {isRTL ? "مطلوبة الآن" : "Action Required"}
                </Badge>
              </div>
              <h4 className="text-sm font-bold text-foreground">
                {isRTL ? nextStepTitleAr : nextStepTitleEn}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {isRTL ? nextStepDescriptionAr : nextStepDescriptionEn}
              </p>
            </div>

            {/* Panel 2: Incomplete Requirements Checklist */}
            <div className="p-4 rounded-2xl bg-secondary/30 border border-border space-y-3 md:col-span-1">
              <div className="flex items-center justify-between text-xs font-bold text-foreground">
                <span className="flex items-center gap-1.5">
                  <AlertCircle className="h-4 w-4 text-warning" />
                  {isRTL ? "المتطلبات غير المكتملة" : "Incomplete Requirements"}
                </span>
                <Badge variant="secondary" className="text-[10px]">
                  {completedCount} / {totalCount} ({progressPercent}%)
                </Badge>
              </div>

              <Progress value={progressPercent} className="h-1.5 bg-muted" />

              <div className="space-y-1.5 max-h-40 overflow-y-auto pr-1">
                {requirements.map((req) => (
                  <label
                    key={req.id}
                    className="flex items-start gap-2 p-1.5 rounded-lg hover:bg-card cursor-pointer transition-colors text-xs"
                  >
                    <input
                      type="checkbox"
                      checked={req.completed}
                      onChange={() => toggleReq(req.id)}
                      className="mt-0.5 rounded border-input text-primary focus:ring-primary"
                    />
                    <div className="flex-1 min-w-0">
                      <span
                        className={`block text-xs ${
                          req.completed ? "line-through text-muted-foreground" : "font-medium text-foreground"
                        }`}
                      >
                        {isRTL ? req.titleAr : req.titleEn}
                      </span>
                      <span className="text-[10px] text-muted-foreground">
                        {isRTL ? `المكلف: ${req.assignedToAr}` : `Assignee: ${req.assignedToEn}`}
                      </span>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Panel 3: Responsible Party (RACI) & Deadlines */}
            <div className="p-4 rounded-2xl bg-secondary/30 border border-border space-y-3 md:col-span-1">
              <div className="flex items-center justify-between text-xs font-bold text-foreground">
                <span className="flex items-center gap-1.5">
                  <UserCheck className="h-4 w-4 text-info" />
                  {isRTL ? "المسؤول عن الإجراء (RACI)" : "Responsible Owner"}
                </span>
                <span className="text-[10px] text-muted-foreground font-mono">{dueDate}</span>
              </div>

              <div className="p-3 rounded-xl bg-card border border-border space-y-1">
                <span className="text-xs font-bold text-foreground block">
                  {isRTL ? responsiblePersonAr : responsiblePersonEn}
                </span>
                <span className="text-[11px] text-muted-foreground block">
                  {isRTL ? responsibleRoleAr : responsibleRoleEn}
                </span>
                <div className="flex items-center gap-1 text-[10px] text-warning pt-1">
                  <Calendar className="h-3 w-3" />
                  <span>
                    {isRTL ? `الموعد النهائي: ${dueDate}` : `Due Deadline: ${dueDate}`}
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-muted-foreground flex items-center justify-between pt-1">
                <span>{isRTL ? "المعتمد (Accountable):" : "Accountable:"}</span>
                <span className="font-bold text-foreground">
                  {isRTL ? "د. ناصر الشهري (CAE)" : "Dr. Nasser (CAE)"}
                </span>
              </div>
            </div>

          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default WorkflowStageGuide;
