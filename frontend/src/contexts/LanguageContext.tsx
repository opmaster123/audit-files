/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

export type Language = "ar" | "en";
export type Direction = "rtl" | "ltr";

interface LanguageContextType {
  language: Language;
  direction: Direction;
  isRTL: boolean;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string, fallback?: string) => string;
}

const translations: Record<string, { ar: string; en: string }> = {
  // Navigation & General
  "app.title": { ar: "منصة المراجعة الداخلية والحوكمة المؤسسية", en: "Internal Audit & Corporate Governance Platform" },
  "search.placeholder": { ar: "بحث شامل في المهام، المخاطر، المستندات... (Ctrl + K)", en: "Search tasks, risks, documents... (Ctrl + K)" },
  "language.switch": { ar: "English", en: "العربية" },
  "language.current": { ar: "العربية", en: "English" },
  
  // Workflow & Stages
  "workflow.currentStage": { ar: "المرحلة الحالية", en: "Current Stage" },
  "workflow.nextStep": { ar: "الخطوة التالية المطلوبة", en: "Next Required Step" },
  "workflow.incompleteReqs": { ar: "المتطلبات غير المكتملة", en: "Incomplete Requirements" },
  "workflow.responsiblePerson": { ar: "الشخص المسؤول عن الإجراء", en: "Responsible Person" },
  "workflow.dueDate": { ar: "تاريخ الاستحقاق", en: "Due Date" },
  "workflow.actionNow": { ar: "مباشرة الإجراء الآن", en: "Take Action Now" },
  
  // Statuses
  "status.draft": { ar: "مسودة", en: "Draft" },
  "status.in_progress": { ar: "قيد التنفيذ", en: "In Progress" },
  "status.under_review": { ar: "قيد المراجعة", en: "Under Review" },
  "status.approved": { ar: "معتمد", en: "Approved" },
  "status.delayed": { ar: "متأخر", en: "Delayed / Overdue" },
  "status.closed": { ar: "مغلق", en: "Closed" },
  
  // Forms & Drafts
  "draft.autosaved": { ar: "تم حفظ المسودة تلقائياً", en: "Draft auto-saved" },
  "draft.restore": { ar: "استعادة المسودة", en: "Restore Draft" },
  "draft.clear": { ar: "مسح المسودة", en: "Clear Draft" },
  "form.stage1": { ar: "المرحلة ١: النطاق والأهداف", en: "Stage 1: Scope & Objectives" },
  "form.stage2": { ar: "المرحلة ٢: تقييم المخاطر والضوابط", en: "Stage 2: Risks & Controls" },
  "form.stage3": { ar: "المرحلة ٣: الملاحظات وإجراءات الفحص", en: "Stage 3: Findings & Procedures" },
  "form.stage4": { ar: "المرحلة ٤: التوصية وخطة المعالجة", en: "Stage 4: Recommendation & CAP" },
  "form.next": { ar: "المرحلة التالية", en: "Next Stage" },
  "form.prev": { ar: "المرحلة السابقة", en: "Previous Stage" },
  "form.save": { ar: "حفظ واعتماد", en: "Save & Submit" },
  
  // Accessibility
  "a11y.title": { ar: "إمكانية الوصول", en: "Accessibility" },
  "a11y.highContrast": { ar: "تباين عالي", en: "High Contrast" },
  "a11y.textZoom": { ar: "تكبير الخط", en: "Text Zoom" },
  
  // Categories
  "category.all": { ar: "الكل", en: "All" },
  "category.tasks": { ar: "المهام الرقابية", en: "Audit Tasks" },
  "category.risks": { ar: "المخاطر", en: "Risks" },
  "category.findings": { ar: "الملاحظات", en: "Findings" },
  "category.recommendations": { ar: "التوصيات", en: "Recommendations" },
  "category.documents": { ar: "المستندات", en: "Documents" },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem("khuta_app_language");
    return saved === "en" ? "en" : "ar";
  });

  const direction: Direction = language === "ar" ? "rtl" : "ltr";
  const isRTL = direction === "rtl";

  useEffect(() => {
    localStorage.setItem("khuta_app_language", language);
    document.documentElement.dir = direction;
    document.documentElement.lang = language;
    if (language === "ar") {
      document.body.classList.add("font-sans");
      document.body.classList.remove("font-latin");
    } else {
      document.body.classList.add("font-latin");
      document.body.classList.remove("font-sans");
    }
  }, [language, direction]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const toggleLanguage = () => {
    setLanguageState((prev) => (prev === "ar" ? "en" : "ar"));
  };

  const t = (key: string, fallback?: string): string => {
    const entry = translations[key];
    if (entry) {
      return entry[language] || fallback || key;
    }
    return fallback || key;
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        direction,
        isRTL,
        setLanguage,
        toggleLanguage,
        t,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
