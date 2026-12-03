import React, { useState, useEffect, useRef } from "react";
import {
  Save,
  Trash2,
  RotateCcw,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  AlertCircle,
  FileText,
  Shield,
  Layers,
  Send
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { useLanguage } from "@/contexts/LanguageContext";

interface StageFormData {
  // Stage 1
  engagementTitle: string;
  department: string;
  leadAuditor: string;
  scopeDescription: string;
  
  // Stage 2
  inherentRiskLevel: string;
  primaryRiskCategory: string;
  identifiedControl: string;
  controlTested: boolean;

  // Stage 3
  findingCondition: string;
  findingCriteria: string;
  rootCause: string;
  impactEstimate: string;

  // Stage 4
  recommendation: string;
  assignedManager: string;
  targetDueDate: string;
  actionPlanSummary: string;
}

const INITIAL_FORM_DATA: StageFormData = {
  engagementTitle: "",
  department: "المالية",
  leadAuditor: "فهد القحطاني",
  scopeDescription: "",
  inherentRiskLevel: "عالي",
  primaryRiskCategory: "تشغيلي",
  identifiedControl: "",
  controlTested: true,
  findingCondition: "",
  findingCriteria: "",
  rootCause: "",
  impactEstimate: "",
  recommendation: "",
  assignedManager: "",
  targetDueDate: "",
  actionPlanSummary: "",
};

const DRAFT_STORAGE_KEY = "khuta_audit_stage_form_draft";

export const StageBasedFormWithDraft: React.FC = () => {
  const { language, isRTL, t } = useLanguage();
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [formData, setFormData] = useState<StageFormData>(() => {
    try {
      const saved = localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // fallback
    }
    return INITIAL_FORM_DATA;
  });

  const [lastSavedTime, setLastSavedTime] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmittedSuccess, setIsSubmittedSuccess] = useState<boolean>(false);
  const autoSaveTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Auto-save draft on data changes
  useEffect(() => {
    if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);

    autoSaveTimerRef.current = setTimeout(() => {
      try {
        localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(formData));
        const now = new Date();
        const timeStr = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
        setLastSavedTime(timeStr);
      } catch (e) {
        console.error("Failed to auto-save draft", e);
      }
    }, 1500);

    return () => {
      if (autoSaveTimerRef.current) clearTimeout(autoSaveTimerRef.current);
    };
  }, [formData]);

  const handleChange = (field: keyof StageFormData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleClearDraft = () => {
    if (window.confirm(isRTL ? "هل أنت متأكد من رغبتك في مسح المسودة والبدء من جديد؟" : "Are you sure you want to clear this draft?")) {
      localStorage.removeItem(DRAFT_STORAGE_KEY);
      setFormData(INITIAL_FORM_DATA);
      setCurrentStep(1);
      setLastSavedTime(null);
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmittedSuccess(true);
      localStorage.removeItem(DRAFT_STORAGE_KEY);
    }, 1000);
  };

  const steps = [
    { number: 1, titleAr: "النطاق والهدف", titleEn: "Scope & Objective" },
    { number: 2, titleAr: "المخاطر والضوابط", titleEn: "Risks & Controls" },
    { number: 3, titleAr: "الملاحظة والأثر", titleEn: "Finding & Impact" },
    { number: 4, titleAr: "التوصية والإسناد", titleEn: "Rec & Assignment" },
  ];

  return (
    <Card className="border-border bg-card shadow-sm" dir={isRTL ? "rtl" : "ltr"}>
      <CardHeader className="pb-3 border-b border-border bg-secondary/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <CardTitle className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" />
              <span>{isRTL ? "نموذج توثيق المراجعة الميدانية المرحلي" : "Phased Fieldwork Documentation Form"}</span>
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground mt-0.5">
              {isRTL
                ? "نموذج إدخال قصير ومقسم بحسب مراحل الفحص مع خاصية الحفظ التلقائي للمسودات"
                : "Bite-sized phased form organized by audit stage with automatic draft preservation"}
            </CardDescription>
          </div>

          {/* Draft Status Badge & Clear Action */}
          <div className="flex items-center gap-2">
            {lastSavedTime && (
              <Badge variant="outline" className="text-[11px] border-success/30 text-success bg-success/5 gap-1.5 py-1">
                <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                <span>
                  {isRTL ? `مسودة محفوظة تلقائياً (${lastSavedTime})` : `Draft auto-saved (${lastSavedTime})`}
                </span>
              </Badge>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClearDraft}
              className="text-xs text-muted-foreground hover:text-destructive h-7 px-2"
              title="مسح المسودة"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {/* Step Progression Bar */}
        <div className="grid grid-cols-4 gap-2 pt-4">
          {steps.map((st) => (
            <button
              key={st.number}
              type="button"
              onClick={() => setCurrentStep(st.number)}
              className={`p-2 rounded-xl text-center border transition-all text-xs ${
                currentStep === st.number
                  ? "border-primary bg-primary text-primary-foreground font-bold shadow-xs"
                  : currentStep > st.number
                  ? "border-success/40 bg-success/10 text-success font-semibold"
                  : "border-border bg-secondary/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              <div className="flex items-center justify-center gap-1">
                {currentStep > st.number ? (
                  <CheckCircle2 className="h-3 w-3 text-success" />
                ) : (
                  <span className="font-mono text-[10px]">{st.number}</span>
                )}
                <span className="truncate">{isRTL ? st.titleAr : st.titleEn}</span>
              </div>
            </button>
          ))}
        </div>
      </CardHeader>

      <CardContent className="p-4 sm:p-6 space-y-4">
        {isSubmittedSuccess ? (
          <div className="p-8 text-center space-y-3 bg-success/5 border border-success/20 rounded-2xl">
            <CheckCircle2 className="h-12 w-12 text-success mx-auto" />
            <h3 className="text-base font-bold text-foreground">
              {isRTL ? "تم اعتماد وحفظ ورقة العمل بنجاح!" : "Workpaper Successfully Submitted & Approved!"}
            </h3>
            <p className="text-xs text-muted-foreground max-w-md mx-auto">
              {isRTL
                ? "تم ترحيل البيانات إلى سجل الملاحظات المركزي وإخطار المشرف والمسؤولين المعنيين."
                : "Data has been synced with the central findings repository and stakeholders notified."}
            </p>
            <Button
              size="sm"
              onClick={() => {
                setIsSubmittedSuccess(false);
                setFormData(INITIAL_FORM_DATA);
                setCurrentStep(1);
              }}
              className="text-xs bg-primary text-primary-foreground font-bold"
            >
              {isRTL ? "إدخال ورقة عمل جديدة" : "Create New Workpaper"}
            </Button>
          </div>
        ) : (
          <div>
            {/* STEP 1: SCOPE & OBJECTIVE */}
            {currentStep === 1 && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">
                      {isRTL ? "عنوان المهمة الرقابية:" : "Engagement Title:"}
                    </label>
                    <Input
                      value={formData.engagementTitle}
                      onChange={(e) => handleChange("engagementTitle", e.target.value)}
                      placeholder={isRTL ? "مثال: مراجعة ضوابط مستودعات المواد الخام" : "e.g. Raw Material Warehouses Audit"}
                      className="text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">
                      {isRTL ? "الإدارة محل الفحص:" : "Auditee Department:"}
                    </label>
                    <select
                      value={formData.department}
                      onChange={(e) => handleChange("department", e.target.value)}
                      className="w-full h-9 rounded-md border border-input bg-card px-3 text-xs text-foreground focus:ring-1 focus:ring-primary"
                    >
                      <option value="المالية">{isRTL ? "الإدارة المالية" : "Finance Dept"}</option>
                      <option value="المشتريات">{isRTL ? "إدارة المشتريات والعقود" : "Procurement"}</option>
                      <option value="تقنية المعلومات">{isRTL ? "تقنية المعلومات والأمن السيبراني" : "IT & Security"}</option>
                      <option value="الموارد البشرية">{isRTL ? "الموارد البشرية" : "Human Resources"}</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">
                    {isRTL ? "نطاق الفحص وحدود المهمة:" : "Scope & Boundaries:"}
                  </label>
                  <Textarea
                    value={formData.scopeDescription}
                    onChange={(e) => handleChange("scopeDescription", e.target.value)}
                    placeholder={
                      isRTL
                        ? "حدد العمليات المشمولة بالفحص والفترة الزمنية (مثال: عمليات الاستلام والصرف للربع الثالث 2024)"
                        : "Define operations covered and time period"
                    }
                    rows={3}
                    className="text-xs"
                  />
                </div>
              </div>
            )}

            {/* STEP 2: RISKS & CONTROLS */}
            {currentStep === 2 && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">
                      {isRTL ? "مستوى الخطر الكامن:" : "Inherent Risk Level:"}
                    </label>
                    <select
                      value={formData.inherentRiskLevel}
                      onChange={(e) => handleChange("inherentRiskLevel", e.target.value)}
                      className="w-full h-9 rounded-md border border-input bg-card px-3 text-xs text-foreground focus:ring-1 focus:ring-primary"
                    >
                      <option value="حرج">{isRTL ? "حرج (Critical)" : "Critical"}</option>
                      <option value="عالي">{isRTL ? "عالي (High)" : "High"}</option>
                      <option value="متوسط">{isRTL ? "متوسط (Medium)" : "Medium"}</option>
                      <option value="منخفض">{isRTL ? "منخفض (Low)" : "Low"}</option>
                    </select>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">
                      {isRTL ? "تصنيف الخطر الرئيسي:" : "Primary Risk Category:"}
                    </label>
                    <select
                      value={formData.primaryRiskCategory}
                      onChange={(e) => handleChange("primaryRiskCategory", e.target.value)}
                      className="w-full h-9 rounded-md border border-input bg-card px-3 text-xs text-foreground focus:ring-1 focus:ring-primary"
                    >
                      <option value="تشغيلي">{isRTL ? "خطر تشغيلي (Operational)" : "Operational"}</option>
                      <option value="مالي">{isRTL ? "خطر مالي (Financial)" : "Financial"}</option>
                      <option value="نظامي/التزام">{isRTL ? "خطر التزام ونظامي (Compliance)" : "Compliance"}</option>
                      <option value="سيبراني">{isRTL ? "خطر أمن سيبراني (Cybersecurity)" : "Cybersecurity"}</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">
                    {isRTL ? "الضابط الرقابي المفحوص:" : "Audited Key Control:"}
                  </label>
                  <Input
                    value={formData.identifiedControl}
                    onChange={(e) => handleChange("identifiedControl", e.target.value)}
                    placeholder={isRTL ? "مثال: التحقق الآلي من سقف اعتماد مدير المشتريات" : "e.g. Automated system threshold verification"}
                    className="text-xs"
                  />
                </div>
              </div>
            )}

            {/* STEP 3: FINDING & IMPACT */}
            {currentStep === 3 && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">
                    {isRTL ? "الحالة والواقع المرصود (Condition):" : "Observed Condition:"}
                  </label>
                  <Textarea
                    value={formData.findingCondition}
                    onChange={(e) => handleChange("findingCondition", e.target.value)}
                    placeholder={isRTL ? "صف ما تم رصده فعلياً بالأرقام والشواهد..." : "Describe factual observations..."}
                    rows={2}
                    className="text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">
                      {isRTL ? "السبب الجذري (Root Cause):" : "Root Cause:"}
                    </label>
                    <Input
                      value={formData.rootCause}
                      onChange={(e) => handleChange("rootCause", e.target.value)}
                      placeholder={isRTL ? "مثال: قصور في إعدادات النظام" : "e.g. System misconfiguration"}
                      className="text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">
                      {isRTL ? "تقدير الأثر المالي أو التشغيلي (Impact):" : "Estimated Impact:"}
                    </label>
                    <Input
                      value={formData.impactEstimate}
                      onChange={(e) => handleChange("impactEstimate", e.target.value)}
                      placeholder={isRTL ? "مثال: أثر مالي محتمل 150,000 ريال" : "e.g. Estimated financial impact"}
                      className="text-xs"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 4: RECOMMENDATION & CAP */}
            {currentStep === 4 && (
              <div className="space-y-4 animate-in fade-in duration-150">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-foreground">
                    {isRTL ? "التوصية الرقابية المقترحة (SMART Recommendation):" : "Audit Recommendation:"}
                  </label>
                  <Textarea
                    value={formData.recommendation}
                    onChange={(e) => handleChange("recommendation", e.target.value)}
                    placeholder={isRTL ? "صياغة توصية محددة وقابلة للقياس وعملية..." : "Formulate practical, measurable recommendation..."}
                    rows={2}
                    className="text-xs"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">
                      {isRTL ? "المسؤول التنفيذي عن المعالجة:" : "Assigned Action Owner:"}
                    </label>
                    <Input
                      value={formData.assignedManager}
                      onChange={(e) => handleChange("assignedManager", e.target.value)}
                      placeholder={isRTL ? "مثال: أ/ عبدالله السعيد - مدير المشتريات" : "e.g. Abdullah - Procurement Director"}
                      className="text-xs"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-foreground">
                      {isRTL ? "الموعد المستهدف للإغلاق:" : "Target Completion Date:"}
                    </label>
                    <Input
                      type="date"
                      value={formData.targetDueDate}
                      onChange={(e) => handleChange("targetDueDate", e.target.value)}
                      className="text-xs"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation & Action Bar */}
            <div className="pt-4 mt-4 border-t border-border flex items-center justify-between gap-3">
              <Button
                variant="outline"
                size="sm"
                disabled={currentStep === 1}
                onClick={() => setCurrentStep((prev) => Math.max(1, prev - 1))}
                className="text-xs gap-1 h-8"
              >
                {isRTL ? <ArrowRight className="h-3.5 w-3.5" /> : <ArrowLeft className="h-3.5 w-3.5" />}
                <span>{isRTL ? "المرحلة السابقة" : "Previous Stage"}</span>
              </Button>

              <div className="flex items-center gap-2">
                {currentStep < 4 ? (
                  <Button
                    size="sm"
                    onClick={() => setCurrentStep((prev) => Math.min(4, prev + 1))}
                    className="text-xs bg-primary text-primary-foreground font-bold gap-1 h-8 shadow-xs"
                  >
                    <span>{isRTL ? "المرحلة التالية" : "Next Stage"}</span>
                    {isRTL ? <ArrowLeft className="h-3.5 w-3.5" /> : <ArrowRight className="h-3.5 w-3.5" />}
                  </Button>
                ) : (
                  <Button
                    size="sm"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="text-xs bg-success text-success-foreground font-bold gap-1 h-8 shadow-xs"
                  >
                    <Send className="h-3.5 w-3.5" />
                    <span>{isSubmitting ? (isRTL ? "جاري الاعتماد..." : "Submitting...") : (isRTL ? "حفظ واعتماد ورقة العمل" : "Submit & Save")}</span>
                  </Button>
                )}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default StageBasedFormWithDraft;
