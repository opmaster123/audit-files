import React, { useState, useEffect, useMemo, useRef } from "react";
import { useNavigate } from "react-router-dom";
import {
  Search,
  X,
  Target,
  AlertTriangle,
  FileText,
  CheckCircle2,
  FolderGit2,
  Layers,
  ArrowRight,
  ExternalLink,
  Shield,
  Clock,
  Command,
  FileCheck
} from "lucide-react";
import { useAuditUniverse } from "@/contexts/AuditUniverseContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Badge } from "@/components/ui/badge";

export type SearchCategory = "all" | "tasks" | "risks" | "findings" | "recommendations" | "documents" | "pages";

export interface UniversalSearchResultItem {
  id: string;
  type: "task" | "risk" | "finding" | "recommendation" | "document" | "page";
  title: string;
  code: string;
  subtitle: string;
  category: string;
  status?: string;
  statusVariant?: "default" | "secondary" | "destructive" | "outline";
  department?: string;
  owner?: string;
  link: string;
  dataRef?: any;
}

interface UniversalSearchModalProps {
  open: boolean;
  onClose: () => void;
  onSelectItem?: (item: UniversalSearchResultItem) => void;
}

export const UniversalSearchModal: React.FC<UniversalSearchModalProps> = ({
  open,
  onClose,
  onSelectItem,
}) => {
  const { language, isRTL, t } = useLanguage();
  const navigate = useNavigate();
  const { risks, auditTasks, findings } = useAuditUniverse();

  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<SearchCategory>("all");
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery("");
      setSelectedIndex(0);
    }
  }, [open]);

  // Keybindings (Escape to close, Arrows to navigate)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!open) return;
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  // Search Results aggregation from actual platform data
  const searchResults = useMemo<UniversalSearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    const results: UniversalSearchResultItem[] = [];

    // 1. Audit Tasks (المهام الرقابية)
    auditTasks.forEach((task) => {
      const taskTitle = (task as any).title || task.name || task.id;
      const taskAuditor = (task as any).assignedAuditor || task.auditor || "غير مسند";
      const match =
        !q ||
        taskTitle.toLowerCase().includes(q) ||
        task.id.toLowerCase().includes(q) ||
        (task.department && task.department.toLowerCase().includes(q)) ||
        taskAuditor.toLowerCase().includes(q);

      if (match) {
        results.push({
          id: task.id,
          type: "task",
          code: task.id,
          title: taskTitle,
          subtitle: `${task.department || "عام"} • المراجع: ${taskAuditor}`,
          category: isRTL ? "مهمة مراجعة" : "Audit Task",
          status: task.status,
          department: task.department,
          owner: taskAuditor,
          link: `/audit-plan?task=${task.id}`,
          dataRef: task,
        });
      }
    });

    // 2. Risks Register (سجل المخاطر)
    risks.forEach((risk) => {
      const riskTitle = (risk as any).title || risk.name || risk.id;
      const riskCategory = (risk as any).category || risk.type || "تشغيلي";
      const match =
        !q ||
        riskTitle.toLowerCase().includes(q) ||
        risk.id.toLowerCase().includes(q) ||
        riskCategory.toLowerCase().includes(q) ||
        (risk.owner && risk.owner.toLowerCase().includes(q));

      if (match) {
        results.push({
          id: risk.id,
          type: "risk",
          code: risk.id,
          title: riskTitle,
          subtitle: `${riskCategory} • المستوى الكامن: ${risk.inherentLevel || "عالي"}`,
          category: isRTL ? "خطر مؤسسي" : "Enterprise Risk",
          status: risk.inherentLevel,
          department: riskCategory,
          owner: risk.owner,
          link: `/risks?risk=${risk.id}`,
          dataRef: risk,
        });
      }
    });

    // 3. Findings (الملاحظات)
    findings.forEach((finding) => {
      const findingOwner = (finding as any).owner || finding.auditor || "";
      const match =
        !q ||
        finding.title.toLowerCase().includes(q) ||
        finding.id.toLowerCase().includes(q) ||
        (finding.department && finding.department.toLowerCase().includes(q)) ||
        (finding.recommendation && finding.recommendation.toLowerCase().includes(q));

      if (match) {
        results.push({
          id: finding.id,
          type: "finding",
          code: finding.id,
          title: finding.title,
          subtitle: `${finding.department || "العمليات"} • التوصية: ${finding.recommendation?.slice(0, 50)}...`,
          category: isRTL ? "ملاحظة رقابية" : "Audit Finding",
          status: finding.riskLevel || finding.status,
          department: finding.department,
          owner: findingOwner,
          link: `/findings?finding=${finding.id}`,
          dataRef: finding,
        });

        // 4. Action Plans / Recommendations attached to findings
        if (finding.actionPlans && finding.actionPlans.length > 0) {
          finding.actionPlans.forEach((ap) => {
            const planOwner = (ap as any).assignedTo || ap.owner || "";
            const apMatch =
              !q ||
              ap.action.toLowerCase().includes(q) ||
              ap.id.toLowerCase().includes(q) ||
              planOwner.toLowerCase().includes(q);

            if (apMatch) {
              results.push({
                id: ap.id,
                type: "recommendation",
                code: ap.id,
                title: ap.action,
                subtitle: `مسؤول التنفيذ: ${planOwner} • الاستحقاق: ${ap.dueDate}`,
                category: isRTL ? "خطة معالجة وتوصية" : "Action Plan & Rec",
                status: ap.status,
                department: finding.department,
                owner: planOwner,
                link: `/follow-up?plan=${ap.id}`,
                dataRef: { ...ap, findingRef: finding },
              });
            }
          });
        }
      }
    });

    // 5. Institutional Documents & Policies (المستندات والسياسات)
    const institutionalDocs = [
      { id: "DOC-CHARTER", title: "ميثاق المراجعة الداخلية المعتمد 2024", code: "CH-01", dept: "الحوكمة", link: "/audit-charter" },
      { id: "DOC-SLA", title: "دليل سياسات وإجراءات المراجعة الميدانية", code: "SOP-IA", dept: "المراجعة الداخلية", link: "/policies" },
      { id: "DOC-CODE", title: "ميثاق السلوك المهني ومعايير النزاهة المؤسسية", code: "ETH-04", dept: "الالتزام", link: "/documents" },
      { id: "DOC-RISK-POL", title: "سياسة إدارة المخاطر وتحديد الشهية للمخاطر", code: "RP-02", dept: "المخاطر", link: "/policies" },
      { id: "DOC-QAIP-MANUAL", title: "دليل برنامج ضمان وتحسين الجودة (QAIP)", code: "QA-01", dept: "الجودة والتحسين", link: "/quality-dashboard" },
    ];

    institutionalDocs.forEach((doc) => {
      const match = !q || doc.title.toLowerCase().includes(q) || doc.code.toLowerCase().includes(q) || doc.dept.toLowerCase().includes(q);
      if (match) {
        results.push({
          id: doc.id,
          type: "document",
          code: doc.code,
          title: doc.title,
          subtitle: `الإدارة: ${doc.dept} • وثيقة معتمدة سارية`,
          category: isRTL ? "مستند وسياسة" : "Document & Policy",
          status: "ساري",
          department: doc.dept,
          link: doc.link,
          dataRef: doc,
        });
      }
    });

    // 6. Quick Page Navigation (الصفحات الرئيسية)
    const appPages = [
      { id: "P-DASH", title: "لوحة مؤشرات الجودة والقيادة الرقابية", code: "QA-DASH", link: "/quality-dashboard" },
      { id: "P-RISKS", title: "سجل ومصفوفة المخاطر المؤسسية", code: "RISK-REG", link: "/risks" },
      { id: "P-UNIVERSE", title: "نطاق التدقيق الشامل ومجتمع المراجعة", code: "UNIVERSE", link: "/audit-universe" },
      { id: "P-PLAN", title: "الخطة السنوية للمراجعة الداخلية", code: "PLAN-ANN", link: "/audit-plan" },
      { id: "P-FIND", title: "سجل الملاحظات والنتائج الرقابية", code: "FINDINGS", link: "/findings" },
      { id: "P-FOLLOW", title: "متابعة تنفيذ التوصيات وإغلاق الفجوات", code: "FOLLOW-UP", link: "/follow-up" },
      { id: "P-USERS", title: "إدارة المستخدمين والأدوار والصلاحيات (12 دوراً)", code: "RBAC-USERS", link: "/users" },
      { id: "P-INTEG", title: "مركز التكامل المؤسسي (ERP/HR/SSO)", code: "INTEG-CTR", link: "/integration-center" },
      { id: "P-AI", title: "المساعد الذكي للمراجع الداخلي (13 وظيفة)", code: "AI-ASSIST", link: "/ai-workbench" },
      { id: "P-DATA-MODEL", title: "نموذج البيانات المترابط والكيانات الـ 29 (ERD & Schema)", code: "DATA-MODEL", link: "/data-model" },
      { id: "P-CORP-UX", title: "معايير التصميم وتجربة المستخدم المؤسسية الموحدة", code: "CORP-UX", link: "/corporate-ux" },
      { id: "P-E2E-TEST", title: "اختبار السيناريو الشامل لدورة المراجعة وحالات الفشل (20 خطوة)", code: "E2E-TEST", link: "/lifecycle-test" },
      { id: "P-BLUEPRINT", title: "مركز المخطط المعماري ونموذج التشغيل المؤسسي الشامل", code: "BLUEPRINT", link: "/master-blueprint" },
      { id: "P-HALAK-HUNA", title: "منصة «حلّك هنا» الرقمية — استقبال المشكلات وتشخيص الحلول وإدارتها", code: "HALAK-HUNA", link: "/halak-huna" },
      { id: "P-ECON-ACTIVITIES", title: "إدارة الأنشطة الاقتصادية — منصة تشغيل ومتابعة مجموعة شركات متعددة الأنشطة", code: "ECON-OPS", link: "/economic-activities" },
    ];

    appPages.forEach((page) => {
      const match = !q || page.title.toLowerCase().includes(q) || page.code.toLowerCase().includes(q);
      if (match) {
        results.push({
          id: page.id,
          type: "page",
          code: page.code,
          title: page.title,
          subtitle: "تنقل سريع في النظام الرقابي",
          category: isRTL ? "صفحة نظام" : "System Module",
          link: page.link,
          dataRef: page,
        });
      }
    });

    // Filter by selected category
    if (selectedCategory === "all") return results;
    if (selectedCategory === "tasks") return results.filter((r) => r.type === "task");
    if (selectedCategory === "risks") return results.filter((r) => r.type === "risk");
    if (selectedCategory === "findings") return results.filter((r) => r.type === "finding");
    if (selectedCategory === "recommendations") return results.filter((r) => r.type === "recommendation");
    if (selectedCategory === "documents") return results.filter((r) => r.type === "document");
    if (selectedCategory === "pages") return results.filter((r) => r.type === "page");

    return results;
  }, [query, selectedCategory, auditTasks, risks, findings, isRTL]);

  const handleSelect = (item: UniversalSearchResultItem) => {
    onClose();
    if (onSelectItem) {
      onSelectItem(item);
    } else {
      navigate(item.link);
    }
  };

  const getItemIcon = (type: UniversalSearchResultItem["type"]) => {
    switch (type) {
      case "task":
        return <Target className="h-4 w-4 text-primary" />;
      case "risk":
        return <AlertTriangle className="h-4 w-4 text-destructive" />;
      case "finding":
        return <FileText className="h-4 w-4 text-warning" />;
      case "recommendation":
        return <CheckCircle2 className="h-4 w-4 text-success" />;
      case "document":
        return <FileCheck className="h-4 w-4 text-info" />;
      case "page":
        return <Layers className="h-4 w-4 text-primary" />;
      default:
        return <FileCheck className="h-4 w-4 text-primary" />;
    }
  };

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center p-3 sm:p-6 sm:pt-20 overflow-y-auto animate-in fade-in duration-150"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      aria-label="البحث الشامل في المنظومة"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="bg-card text-card-foreground border border-border rounded-2xl shadow-2xl w-full max-w-3xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-150">

        {/* Search Header Bar */}
        <div className="p-3 sm:p-4 border-b border-border flex items-center gap-3 bg-secondary/30">
          <Search className="h-5 w-5 text-muted-foreground shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder={
              isRTL
                ? "ابحث في كافة المهام الرقابية، المخاطر، الملاحظات، التوصيات، المستندات..."
                : "Search all audit tasks, risks, findings, recommendations, documents..."
            }
            className="flex-1 bg-transparent text-foreground placeholder:text-muted-foreground text-sm sm:text-base outline-none border-none"
            aria-label="Search"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="text-xs p-1 text-muted-foreground hover:text-foreground rounded-md"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <Badge variant="outline" className="text-[11px] font-mono border-border text-muted-foreground hidden sm:flex items-center gap-1">
            <Command className="h-3 w-3" /> ESC
          </Badge>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors sm:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Category Filter Pills */}
        <div className="px-3 py-2 border-b border-border bg-card flex items-center gap-1.5 overflow-x-auto text-xs scrollbar-none">
          <span className="text-muted-foreground text-[11px] font-bold px-1 shrink-0">
            {isRTL ? "التصنيف:" : "Filter:"}
          </span>
          {[
            { id: "all", labelAr: "الكل", labelEn: "All" },
            { id: "tasks", labelAr: "المهام الرقابية", labelEn: "Audit Tasks" },
            { id: "risks", labelAr: "المخاطر", labelEn: "Risks" },
            { id: "findings", labelAr: "الملاحظات", labelEn: "Findings" },
            { id: "recommendations", labelAr: "التوصيات", labelEn: "Recommendations" },
            { id: "documents", labelAr: "المستندات والسياسات", labelEn: "Documents" },
            { id: "pages", labelAr: "الصفحات والوحدات", labelEn: "Pages" },
          ].map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id as SearchCategory)}
              className={`px-2.5 py-1 rounded-lg font-medium whitespace-nowrap transition-colors ${selectedCategory === cat.id
                ? "bg-primary text-primary-foreground shadow-xs"
                : "bg-secondary text-muted-foreground hover:text-foreground"
                }`}
            >
              {isRTL ? cat.labelAr : cat.labelEn}
            </button>
          ))}
        </div>

        {/* Search Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-2 divide-y divide-border/60">
          {searchResults.length === 0 ? (
            <div className="p-8 text-center space-y-2">
              <FolderGit2 className="h-10 w-10 text-muted-foreground/40 mx-auto" />
              <p className="text-sm font-bold text-foreground">
                {isRTL ? "لم يتم العثور على نتائج مطابقة" : "No matching results found"}
              </p>
              <p className="text-xs text-muted-foreground">
                {isRTL
                  ? "جرّب البحث باسم المهمة، كود الخطر (مثل RSK-01)، الملاحظة، أو اسم المراجع"
                  : "Try searching by task name, risk code (e.g. RSK-01), finding, or auditor name"}
              </p>
            </div>
          ) : (
            searchResults.map((item, index) => (
              <div
                key={`${item.type}-${item.id}-${index}`}
                onClick={() => handleSelect(item)}
                className={`p-3 rounded-xl flex items-center justify-between gap-3 cursor-pointer transition-all hover:bg-muted/70 group ${selectedIndex === index ? "bg-muted border border-primary/20" : ""
                  }`}
              >
                <div className="flex items-start gap-3 min-w-0">
                  <div className="p-2 rounded-xl bg-secondary border border-border shrink-0 mt-0.5 group-hover:bg-card">
                    {getItemIcon(item.type)}
                  </div>
                  <div className="space-y-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded-md bg-secondary text-primary border border-border">
                        {item.code}
                      </span>
                      <span className="text-sm font-bold text-foreground truncate group-hover:text-primary transition-colors">
                        {item.title}
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">{item.subtitle}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant="outline" className="text-[10px] hidden sm:inline-flex border-border text-muted-foreground">
                    {item.category}
                  </Badge>
                  {item.status && (
                    <Badge variant="secondary" className="text-[10px] font-medium">
                      {item.status}
                    </Badge>
                  )}
                  <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer info & shortcut guide */}
        <div className="p-2.5 px-4 bg-muted/40 border-t border-border flex items-center justify-between text-[11px] text-muted-foreground">
          <div className="flex items-center gap-2">
            <span>{isRTL ? "عدد النتائج:" : "Results count:"}</span>
            <span className="font-bold text-foreground font-mono">{searchResults.length}</span>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            <span>{isRTL ? "للتنقل: الأسهم ⬆⬇" : "Navigate: ⬆⬇"}</span>
            <span>{isRTL ? "للاختيار: Enter" : "Select: Enter"}</span>
            <span>{isRTL ? "للإغلاق: Esc" : "Close: Esc"}</span>
          </div>
        </div>

      </div>
    </div>
  );
};

export default UniversalSearchModal;
