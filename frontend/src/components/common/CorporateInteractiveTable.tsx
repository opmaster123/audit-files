import React, { useState, useMemo } from "react";
import {
  Search,
  Filter,
  Download,
  ChevronDown,
  ChevronUp,
  ArrowUpDown,
  ExternalLink,
  Eye,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Layers,
  Building2,
  User,
  Shield,
  FileText
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useAuditUniverse } from "@/contexts/AuditUniverseContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { ItemDetailData, DetailItemType } from "./ItemDetailDrawer";

interface CorporateInteractiveTableProps {
  onSelectItem?: (item: ItemDetailData) => void;
}

export const CorporateInteractiveTable: React.FC<CorporateInteractiveTableProps> = ({
  onSelectItem,
}) => {
  const { language, isRTL, t } = useLanguage();
  const { risks, auditTasks, findings } = useAuditUniverse();

  // Filters state
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("all");
  const [deptFilter, setDeptFilter] = useState<string>("all");
  const [severityFilter, setSeverityFilter] = useState<string>("all");
  const [sortField, setSortField] = useState<string>("code");
  const [sortDirection, setSortDirection] = useState<"asc" | "desc">("asc");
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 8;

  // Unify entities into a standardized table structure
  const rawRows = useMemo<ItemDetailData[]>(() => {
    const rows: ItemDetailData[] = [];

    // Audit Tasks
    auditTasks.forEach((t) => {
      const taskTitle = (t as any).title || t.name || t.id;
      const taskBudgetedHours = (t as any).budgetedHours || t.hours || 120;
      const taskActualHours = (t as any).actualHours || 0;
      const taskAuditor = (t as any).assignedAuditor || t.auditor || "فهد القحطاني";
      rows.push({
        id: t.id,
        type: "task",
        code: t.id,
        title: taskTitle,
        description: `مهمة مراجعة داخلية لإدارة ${t.department || "العمليات"}. الساعات الفعلية: ${taskActualHours} من ${taskBudgetedHours} ساعة مخطط لها.`,
        status: t.status === "completed" ? "مكتمل" : t.status === "in-progress" ? "قيد التنفيذ" : "مجدول",
        priority: "متوسط",
        department: t.department || "المالية",
        owner: taskAuditor,
        dueDate: t.period || "2024-Q4",
        taskDetails: {
          budgetedHours: taskBudgetedHours,
          actualHours: taskActualHours,
          leadAuditor: taskAuditor,
          objectives: ["فحص موثوقية العمليات المحاسبية", "التحقق من الامتثال لسياسات الحوكمة"],
        },
      });
    });

    // Risks
    risks.forEach((r) => {
      const riskTitle = (r as any).title || r.name || r.id;
      const riskCategory = (r as any).category || r.type || "تشغيلي";
      const riskDescription = (r as any).description || `خطر مؤسسي متعلق بـ ${riskCategory}.`;
      rows.push({
        id: r.id,
        type: "risk",
        code: r.id,
        title: riskTitle,
        description: riskDescription,
        status: r.residualLevel || "معتمد",
        priority: (r.inherentLevel === "حرج" || r.inherentLevel === "عالي" || r.inherentLevel === "متوسط" || r.inherentLevel === "منخفض") ? r.inherentLevel : "عالي",
        department: riskCategory,
        owner: r.owner || "أحمد المنصور",
        dueDate: "2024-12-31",
        riskDetails: {
          category: riskCategory,
          controlEffectiveness: "مقبول",
          existingControls: ["الفصل بين المهام", "المصادقة الثنائية"],
        },
      });
    });

    // Findings
    findings.forEach((f) => {
      const findingDesc = (f as any).description || f.currentState || "ملاحظة رقابية مرصودة أثناء أعمال الفحص الميداني.";
      const findingOwner = (f as any).owner || f.auditor || "سارة العتيبي";
      rows.push({
        id: f.id,
        type: "finding",
        code: f.id,
        title: f.title,
        description: findingDesc,
        status: f.status || "قيد المراجعة",
        priority: (f.riskLevel === "حرج" || f.riskLevel === "عالي" || f.riskLevel === "متوسط" || f.riskLevel === "منخفض") ? f.riskLevel : "متوسط",
        department: f.department || "المشتريات",
        owner: findingOwner,
        dueDate: f.dueDate || "2024-11-20",
        findingDetails: {
          conditionAr: findingDesc,
          recommendationAr: f.recommendation,
          criteriaAr: "المعايير المعتمدة في السياسات والإجراءات الداخلية",
          effectAr: "مخاطر تشغيلية ومالية على دقة البيانات",
          causeAr: "قصور في إجراءات المطابقة والتحقق الدوري",
        },
      });

      // Include recommendations if any
      if (f.actionPlans && f.actionPlans.length > 0) {
        f.actionPlans.forEach((ap) => {
          const planOwner = (ap as any).assignedTo || ap.owner || "خالد الدوسري";
          rows.push({
            id: ap.id,
            type: "recommendation",
            code: ap.id,
            title: ap.action,
            description: `خطة معالجة تابعة للملاحظة ${f.id}. المسؤول: ${planOwner}.`,
            status: ap.status === "مكتمل" ? "مكتمل" : ap.status === "متأخر" ? "متأخر" : "قيد التنفيذ",
            priority: f.riskLevel === "حرج" ? "حرج" : "عالي",
            department: f.department || "المشتريات",
            owner: planOwner,
            dueDate: ap.dueDate || "2024-12-15",
            recommendationDetails: {
              findingRefCode: f.id,
              targetCompletionDate: ap.dueDate,
              assignedManager: planOwner,
              implementationProgress: ap.status === "مكتمل" ? 100 : 60,
            },
          });
        });
      }
    });

    return rows;
  }, [auditTasks, risks, findings]);

  // Filter & Sort
  const filteredRows = useMemo(() => {
    let result = rawRows;

    // Search query
    if (searchTerm.trim()) {
      const q = searchTerm.toLowerCase();
      result = result.filter(
        (r) =>
          r.title.toLowerCase().includes(q) ||
          r.code.toLowerCase().includes(q) ||
          (r.department && r.department.toLowerCase().includes(q)) ||
          (r.owner && r.owner.toLowerCase().includes(q))
      );
    }

    // Entity Type filter
    if (typeFilter !== "all") {
      result = result.filter((r) => r.type === typeFilter);
    }

    // Department filter
    if (deptFilter !== "all") {
      result = result.filter((r) => r.department?.includes(deptFilter));
    }

    // Severity filter
    if (severityFilter !== "all") {
      result = result.filter((r) => r.priority === severityFilter);
    }

    // Sort
    result.sort((a, b) => {
      let valA = (a as any)[sortField] || "";
      let valB = (b as any)[sortField] || "";
      if (typeof valA === "string") valA = valA.toLowerCase();
      if (typeof valB === "string") valB = valB.toLowerCase();

      if (valA < valB) return sortDirection === "asc" ? -1 : 1;
      if (valA > valB) return sortDirection === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [rawRows, searchTerm, typeFilter, deptFilter, severityFilter, sortField, sortDirection]);

  // Pagination
  const totalPages = Math.ceil(filteredRows.length / pageSize) || 1;
  const paginatedRows = useMemo(() => {
    const start = (currentPage - 1) * pageSize;
    return filteredRows.slice(start, start + pageSize);
  }, [filteredRows, currentPage, pageSize]);

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortDirection((prev) => (prev === "asc" ? "desc" : "asc"));
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const getPriorityBadgeClass = (p?: string) => {
    switch (p) {
      case "حرج":
        return "bg-destructive/15 text-destructive border-destructive/30";
      case "عالي":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "متوسط":
        return "bg-warning/15 text-warning border-warning/30";
      case "منخفض":
        return "bg-success/15 text-success border-success/30";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const getTypeBadgeClass = (type: DetailItemType) => {
    switch (type) {
      case "task":
        return "border-primary/30 text-primary bg-primary/5";
      case "risk":
        return "border-destructive/30 text-destructive bg-destructive/5";
      case "finding":
        return "border-warning/30 text-warning bg-warning/5";
      case "recommendation":
        return "border-success/30 text-success bg-success/5";
    }
  };

  const handleExportCSV = () => {
    const headers = ["الكود", "النوع", "العنوان", "الإدارة", "المسؤول", "الأولوية", "الحالة", "الاستحقاق"];
    const csvContent =
      "data:text/csv;charset=utf-8,\uFEFF" +
      [
        headers.join(","),
        ...filteredRows.map((r) =>
          [
            `"${r.code}"`,
            `"${r.type}"`,
            `"${r.title.replace(/"/g, '""')}"`,
            `"${r.department || ""}"`,
            `"${r.owner || ""}"`,
            `"${r.priority || ""}"`,
            `"${r.status || ""}"`,
            `"${r.dueDate || ""}"`,
          ].join(",")
        ),
      ].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `سجل_الرقابة_المؤسسية_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Card className="border-border bg-card shadow-sm" dir={isRTL ? "rtl" : "ltr"}>
      <CardHeader className="pb-3 border-b border-border bg-secondary/20">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <CardTitle className="text-base sm:text-lg font-bold text-foreground flex items-center gap-2">
              <Layers className="h-5 w-5 text-primary" />
              <span>{isRTL ? "السجل الرقابي التفاعلي الموحد" : "Unified Interactive Audit Register"}</span>
            </CardTitle>
            <CardDescription className="text-xs text-muted-foreground mt-0.5">
              {isRTL
                ? "جدول تفاعلي متقدم يدعم الفلترة متعددة الأبعاد، والفرز، والتصدير، واستعراض تفاصيل أي سجل بضغطة زر"
                : "Advanced interactive table with multi-dimensional filtering, sorting, export, and quick detail drawer"}
            </CardDescription>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={handleExportCSV}
              className="text-xs gap-1.5 h-8 border-border text-foreground hover:bg-muted"
            >
              <Download className="h-3.5 w-3.5 text-primary" />
              <span>{isRTL ? "تصدير CSV" : "Export CSV"}</span>
            </Button>
          </div>
        </div>

        {/* Filters Toolbar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2 pt-3">
          {/* Live Search */}
          <div className="relative">
            <Search className="absolute right-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder={isRTL ? "بحث سريع بالكود، الاسم، المسؤول..." : "Search code, title, owner..."}
              className="h-8 pr-8 pl-3 text-xs"
            />
          </div>

          {/* Type Filter */}
          <select
            value={typeFilter}
            onChange={(e) => {
              setTypeFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="h-8 rounded-md border border-input bg-card px-2.5 text-xs text-foreground focus:ring-1 focus:ring-primary"
          >
            <option value="all">{isRTL ? "جميع الأنواع (مهام، مخاطر، ملاحظات)" : "All Entity Types"}</option>
            <option value="task">{isRTL ? "المهام الرقابية فقط" : "Audit Tasks Only"}</option>
            <option value="risk">{isRTL ? "المخاطر المؤسسية فقط" : "Enterprise Risks Only"}</option>
            <option value="finding">{isRTL ? "الملاحظات الرقابية فقط" : "Findings Only"}</option>
            <option value="recommendation">{isRTL ? "التوصيات وخطط المعالجة" : "Recommendations (CAP)"}</option>
          </select>

          {/* Department Filter */}
          <select
            value={deptFilter}
            onChange={(e) => {
              setDeptFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="h-8 rounded-md border border-input bg-card px-2.5 text-xs text-foreground focus:ring-1 focus:ring-primary"
          >
            <option value="all">{isRTL ? "جميع الإدارات" : "All Departments"}</option>
            <option value="المالية">{isRTL ? "الإدارة المالية" : "Finance"}</option>
            <option value="المشتريات">{isRTL ? "المشتريات وسلاسل الإمداد" : "Procurement"}</option>
            <option value="تقنية">{isRTL ? "تقنية المعلومات" : "IT"}</option>
            <option value="العمليات">{isRTL ? "العمليات والتشغيل" : "Operations"}</option>
            <option value="الموارد">{isRTL ? "الموارد البشرية" : "HR"}</option>
          </select>

          {/* Severity Filter */}
          <select
            value={severityFilter}
            onChange={(e) => {
              setSeverityFilter(e.target.value);
              setCurrentPage(1);
            }}
            className="h-8 rounded-md border border-input bg-card px-2.5 text-xs text-foreground focus:ring-1 focus:ring-primary"
          >
            <option value="all">{isRTL ? "جميع مستويات الأولوية" : "All Priorities"}</option>
            <option value="حرج">{isRTL ? "حرج (Critical)" : "Critical"}</option>
            <option value="عالي">{isRTL ? "عالي (High)" : "High"}</option>
            <option value="متوسط">{isRTL ? "متوسط (Medium)" : "Medium"}</option>
            <option value="منخفض">{isRTL ? "منخفض (Low)" : "Low"}</option>
          </select>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-xs text-start">
            <thead className="bg-muted/40 border-b border-border text-muted-foreground font-semibold">
              <tr>
                <th
                  onClick={() => handleSort("code")}
                  className="py-2.5 px-3 text-start cursor-pointer hover:text-foreground transition-colors"
                >
                  <div className="flex items-center gap-1">
                    <span>{isRTL ? "الكود" : "Code"}</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort("type")}
                  className="py-2.5 px-3 text-start cursor-pointer hover:text-foreground transition-colors"
                >
                  <div className="flex items-center gap-1">
                    <span>{isRTL ? "النوع" : "Type"}</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort("title")}
                  className="py-2.5 px-3 text-start cursor-pointer hover:text-foreground transition-colors"
                >
                  <div className="flex items-center gap-1">
                    <span>{isRTL ? "العنوان والبيان" : "Title & Subject"}</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort("department")}
                  className="py-2.5 px-3 text-start cursor-pointer hover:text-foreground transition-colors"
                >
                  <div className="flex items-center gap-1">
                    <span>{isRTL ? "الإدارة" : "Department"}</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th
                  onClick={() => handleSort("owner")}
                  className="py-2.5 px-3 text-start cursor-pointer hover:text-foreground transition-colors"
                >
                  <div className="flex items-center gap-1">
                    <span>{isRTL ? "المسؤول" : "Owner"}</span>
                    <ArrowUpDown className="h-3 w-3" />
                  </div>
                </th>
                <th className="py-2.5 px-3 text-start">{isRTL ? "الأولوية" : "Priority"}</th>
                <th className="py-2.5 px-3 text-start">{isRTL ? "الحالة" : "Status"}</th>
                <th className="py-2.5 px-3 text-center">{isRTL ? "التفاصيل" : "Action"}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {paginatedRows.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-8 text-center text-muted-foreground text-xs">
                    {isRTL ? "لا توجد سجلات مطابقة لمعايير الفلترة المحددة" : "No records matching filters"}
                  </td>
                </tr>
              ) : (
                paginatedRows.map((row) => (
                  <tr
                    key={`${row.type}-${row.id}`}
                    onClick={() => onSelectItem && onSelectItem(row)}
                    className="hover:bg-muted/40 transition-colors cursor-pointer group"
                  >
                    <td className="py-2.5 px-3 font-mono font-bold text-primary">
                      {row.code}
                    </td>
                    <td className="py-2.5 px-3">
                      <Badge variant="outline" className={`text-[10px] ${getTypeBadgeClass(row.type)}`}>
                        {row.type === "task"
                          ? isRTL ? "مهمة" : "Task"
                          : row.type === "risk"
                          ? isRTL ? "خطر" : "Risk"
                          : row.type === "finding"
                          ? isRTL ? "ملاحظة" : "Finding"
                          : isRTL ? "توصية" : "Rec"}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-3 max-w-xs sm:max-w-md">
                      <span className="font-bold text-foreground block truncate group-hover:text-primary transition-colors">
                        {row.title}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-muted-foreground whitespace-nowrap">
                      {row.department || "عام"}
                    </td>
                    <td className="py-2.5 px-3 text-foreground font-medium whitespace-nowrap">
                      {row.owner || "غير مسند"}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      {row.priority && (
                        <Badge variant="outline" className={`text-[10px] ${getPriorityBadgeClass(row.priority)}`}>
                          {row.priority}
                        </Badge>
                      )}
                    </td>
                    <td className="py-2.5 px-3 whitespace-nowrap">
                      <Badge variant="secondary" className="text-[10px]">
                        {row.status}
                      </Badge>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onSelectItem) onSelectItem(row);
                        }}
                        className="h-7 w-7 p-0 text-muted-foreground group-hover:text-primary"
                        title="عرض بطاقة التفاصيل"
                      >
                        <Eye className="h-3.5 w-3.5" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="p-3 border-t border-border bg-secondary/30 flex items-center justify-between text-xs text-muted-foreground">
          <div>
            <span>{isRTL ? "إجمالي السجلات:" : "Total Records:"} </span>
            <span className="font-bold text-foreground font-mono">{filteredRows.length}</span>
            <span className="mx-2">•</span>
            <span>{isRTL ? `الصفحة ${currentPage} من ${totalPages}` : `Page ${currentPage} of ${totalPages}`}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="text-xs h-7 px-2.5"
            >
              {isRTL ? "السابق" : "Previous"}
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="text-xs h-7 px-2.5"
            >
              {isRTL ? "التالي" : "Next"}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CorporateInteractiveTable;
