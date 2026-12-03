import React, { useState } from "react";
import {
  X,
  Target,
  AlertTriangle,
  FileText,
  CheckCircle2,
  Clock,
  Building2,
  User,
  Calendar,
  Layers,
  Paperclip,
  Share2,
  Printer,
  History,
  ShieldAlert,
  ArrowRight,
  ArrowLeft,
  ExternalLink,
  Lock,
  CheckSquare
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLanguage } from "@/contexts/LanguageContext";

export type DetailItemType = "task" | "risk" | "finding" | "recommendation";

export interface ItemDetailData {
  id: string;
  type: DetailItemType;
  code: string;
  title: string;
  description?: string;
  status: string;
  priority?: "حرج" | "عالي" | "متوسط" | "منخفض" | "CRITICAL" | "HIGH" | "MEDIUM" | "LOW";
  department?: string;
  owner?: string;
  dueDate?: string;
  createdDate?: string;
  dataRef?: any;
  
  // Specific fields
  taskDetails?: {
    scope?: string;
    objectives?: string[];
    budgetedHours?: number;
    actualHours?: number;
    assignedTeam?: string[];
    leadAuditor?: string;
    workpaperCount?: number;
    findingsCount?: number;
  };

  riskDetails?: {
    inherentLikelihood?: number;
    inherentImpact?: number;
    residualLikelihood?: number;
    residualImpact?: number;
    category?: string;
    existingControls?: string[];
    controlEffectiveness?: string;
  };

  findingDetails?: {
    conditionAr?: string;  // الواقع
    criteriaAr?: string;   // المعيار
    causeAr?: string;      // السبب الجذري
    effectAr?: string;     // الأثر المالي والتشغيلي
    recommendationAr?: string;
    managementResponseAr?: string;
    evidenceDocuments?: { name: string; size: string; date: string }[];
  };

  recommendationDetails?: {
    findingRefCode?: string;
    actionSteps?: string[];
    implementationProgress?: number;
    targetCompletionDate?: string;
    assignedManager?: string;
    auditVerificationStatus?: string;
  };
}

interface ItemDetailDrawerProps {
  open: boolean;
  onClose: () => void;
  item: ItemDetailData | null;
  onUpdateStatus?: (newStatus: string) => void;
}

export const ItemDetailDrawer: React.FC<ItemDetailDrawerProps> = ({
  open,
  onClose,
  item,
  onUpdateStatus,
}) => {
  const { language, isRTL, t } = useLanguage();
  const [activeTab, setActiveTab] = useState<string>("overview");

  if (!open || !item) return null;

  const getPriorityBadgeClass = (p?: string) => {
    switch (p) {
      case "حرج":
      case "CRITICAL":
        return "bg-destructive/15 text-destructive border-destructive/30";
      case "عالي":
      case "HIGH":
        return "bg-destructive/10 text-destructive border-destructive/20";
      case "متوسط":
      case "MEDIUM":
        return "bg-warning/15 text-warning border-warning/30";
      case "منخفض":
      case "LOW":
        return "bg-success/15 text-success border-success/30";
      default:
        return "bg-muted text-muted-foreground border-border";
    }
  };

  const getItemTypeIcon = (type: DetailItemType) => {
    switch (type) {
      case "task":
        return <Target className="h-5 w-5 text-primary" />;
      case "risk":
        return <AlertTriangle className="h-5 w-5 text-destructive" />;
      case "finding":
        return <FileText className="h-5 w-5 text-warning" />;
      case "recommendation":
        return <CheckCircle2 className="h-5 w-5 text-success" />;
    }
  };

  const getItemTypeLabel = (type: DetailItemType) => {
    switch (type) {
      case "task":
        return isRTL ? "مهمة مراجعة رقابية" : "Audit Engagement";
      case "risk":
        return isRTL ? "خطر مؤسسي معتمد" : "Enterprise Risk";
      case "finding":
        return isRTL ? "ملاحظة ونتيجة تدقيق" : "Audit Finding";
      case "recommendation":
        return isRTL ? "توصية وخطة معالجة (CAP)" : "Corrective Action Plan";
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      role="dialog"
      aria-modal="true"
      dir={isRTL ? "rtl" : "ltr"}
    >
      <div className="bg-card text-card-foreground border-s border-border w-full max-w-2xl h-full shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-right duration-200">
        
        {/* Drawer Header */}
        <div className="p-4 sm:p-5 border-b border-border bg-secondary/30 flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="p-2.5 rounded-2xl bg-card border border-border shadow-xs shrink-0 mt-0.5">
              {getItemTypeIcon(item.type)}
            </div>
            <div className="space-y-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <Badge variant="outline" className="font-mono text-xs font-bold text-primary border-primary/30">
                  {item.code}
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  {getItemTypeLabel(item.type)}
                </Badge>
                {item.priority && (
                  <Badge variant="outline" className={`text-xs ${getPriorityBadgeClass(item.priority)}`}>
                    {item.priority}
                  </Badge>
                )}
                <Badge variant="secondary" className="text-xs font-medium">
                  {item.status}
                </Badge>
              </div>
              <h2 className="text-base sm:text-lg font-bold text-foreground leading-snug">
                {item.title}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <Button
              variant="ghost"
              size="icon"
              onClick={handlePrint}
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
              title="طباعة بطاقة التفاصيل"
            >
              <Printer className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8 text-muted-foreground hover:text-foreground"
              title="إغلاق النافذة"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="px-4 border-b border-border bg-card">
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="bg-transparent h-11 p-0 gap-4 border-b-0">
              <TabsTrigger
                value="overview"
                className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-2 text-xs font-bold"
              >
                {isRTL ? "نظرة عامة والبيانات" : "Overview"}
              </TabsTrigger>
              <TabsTrigger
                value="analysis"
                className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-2 text-xs font-bold"
              >
                {isRTL ? "التحليل والحوكمة" : "Governance & Analysis"}
              </TabsTrigger>
              <TabsTrigger
                value="evidence"
                className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-2 text-xs font-bold"
              >
                {isRTL ? "الأدلة والملفات" : "Evidence & Files"}
              </TabsTrigger>
              <TabsTrigger
                value="audit_trail"
                className="data-[state=active]:border-b-2 data-[state=active]:border-primary data-[state=active]:text-primary rounded-none px-2 text-xs font-bold"
              >
                {isRTL ? "سجل التعديلات والتدقيق" : "Audit Trail"}
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Drawer Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          
          {/* TAB 1: OVERVIEW */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              
              {/* Core Metadata Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-3.5 rounded-2xl bg-secondary/30 border border-border text-xs">
                <div>
                  <span className="text-muted-foreground block text-[11px]">{isRTL ? "الإدارة المعنية:" : "Department:"}</span>
                  <span className="font-bold text-foreground flex items-center gap-1 mt-0.5">
                    <Building2 className="h-3.5 w-3.5 text-primary" />
                    {item.department || "الإدارة المالية"}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">{isRTL ? "المسؤول / المكلف:" : "Assignee / Owner:"}</span>
                  <span className="font-bold text-foreground flex items-center gap-1 mt-0.5">
                    <User className="h-3.5 w-3.5 text-info" />
                    {item.owner || "فهد القحطاني"}
                  </span>
                </div>
                <div>
                  <span className="text-muted-foreground block text-[11px]">{isRTL ? "تاريخ الاستحقاق:" : "Due Date:"}</span>
                  <span className="font-bold text-foreground flex items-center gap-1 mt-0.5">
                    <Calendar className="h-3.5 w-3.5 text-warning" />
                    {item.dueDate || "2024-11-15"}
                  </span>
                </div>
              </div>

              {/* Description */}
              {item.description && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-foreground">{isRTL ? "الوصف التفصيلي:" : "Description:"}</h4>
                  <div className="p-3.5 rounded-xl bg-card border border-border text-xs text-muted-foreground leading-relaxed">
                    {item.description}
                  </div>
                </div>
              )}

              {/* SPECIFIC VIEW: TASK */}
              {item.type === "task" && item.taskDetails && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="p-3 rounded-xl bg-secondary/40 border border-border space-y-1">
                      <span className="text-[11px] text-muted-foreground">{isRTL ? "الساعات المخططة:" : "Budgeted Hours:"}</span>
                      <p className="text-lg font-bold text-foreground">{item.taskDetails.budgetedHours || 160} ساعة</p>
                    </div>
                    <div className="p-3 rounded-xl bg-secondary/40 border border-border space-y-1">
                      <span className="text-[11px] text-muted-foreground">{isRTL ? "الساعات الفعلية:" : "Actual Hours:"}</span>
                      <p className="text-lg font-bold text-primary">{item.taskDetails.actualHours || 112} ساعة</p>
                    </div>
                  </div>

                  {item.taskDetails.objectives && (
                    <div className="space-y-2">
                      <h4 className="text-xs font-bold text-foreground">{isRTL ? "أهداف المهمة الرقابية:" : "Engagement Objectives:"}</h4>
                      <ul className="space-y-1.5 text-xs text-muted-foreground list-disc list-inside">
                        {item.taskDetails.objectives.map((obj, i) => (
                          <li key={i}>{obj}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}

              {/* SPECIFIC VIEW: FINDING (5 Elements of an Internal Audit Finding) */}
              {item.type === "finding" && (
                <div className="space-y-3">
                  <h4 className="text-xs font-bold text-foreground">{isRTL ? "عناصر الملاحظة الخمسة (IIA Standards):" : "5 Core Elements of Finding:"}</h4>
                  
                  <div className="space-y-2 text-xs">
                    <div className="p-3 rounded-xl bg-destructive/5 border border-destructive/20 space-y-1">
                      <span className="font-bold text-destructive block">1. الواقع والحالة الفعلية (Condition):</span>
                      <p className="text-foreground">
                        {item.findingDetails?.conditionAr || "عدم توفر مطابقة شهرية بين أوامر الشراء الصادرة من نظام المشتريات وفواتير الموردين المسجلة في النظام المالي."}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-secondary/40 border border-border space-y-1">
                      <span className="font-bold text-foreground block">2. المعيار والسياسة المعتمدة (Criteria):</span>
                      <p className="text-muted-foreground">
                        {item.findingDetails?.criteriaAr || "المادة 14 من لائحة المشتريات المعتمدة تنص على إلزامية المطابقة الثلاثية (PO, GRN, Invoice) قبل الصرف."}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-warning/5 border border-warning/20 space-y-1">
                      <span className="font-bold text-warning block">3. السبب الجذري (Root Cause):</span>
                      <p className="text-foreground">
                        {item.findingDetails?.causeAr || "غياب الربط الآلي بين بوابة الموردين ونظام إدارة المستودعات، والاعتماد على المطابقات اليدوية."}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-destructive/5 border border-destructive/20 space-y-1">
                      <span className="font-bold text-destructive block">4. الأثر المالي والتشغيلي (Effect / Impact):</span>
                      <p className="text-foreground">
                        {item.findingDetails?.effectAr || "مخاطر سداد فواتير مكررة أو فروقات في الأسعار تقدر بحوالي 340,000 ريال خلال الربع الحالي."}
                      </p>
                    </div>

                    <div className="p-3 rounded-xl bg-success/5 border border-success/20 space-y-1">
                      <span className="font-bold text-success block">5. التوصية المقترحة (Recommendation):</span>
                      <p className="text-foreground">
                        {item.findingDetails?.recommendationAr || "تفعيل خاصية المطابقة الثلاثية الإلزامية في نظام ERP وعدم تمرير أي أمر صرف دون استيفاء محضر الاستلام."}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SPECIFIC VIEW: RECOMMENDATION / CAP */}
              {item.type === "recommendation" && (
                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-secondary/40 border border-border space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-foreground">{isRTL ? "نسبة إنجاز خطة المعالجة:" : "Implementation Progress:"}</span>
                      <span className="font-bold text-primary font-mono">
                        {item.recommendationDetails?.implementationProgress || 65}%
                      </span>
                    </div>
                    <Progress value={item.recommendationDetails?.implementationProgress || 65} className="h-2 bg-muted" />
                  </div>

                  <div className="p-3 rounded-xl bg-card border border-border space-y-2 text-xs">
                    <span className="font-bold text-foreground block">{isRTL ? "خطوات التنفيذ والإغلاق:" : "Action Steps:"}</span>
                    <ul className="space-y-1.5 text-muted-foreground list-disc list-inside">
                      <li>إعداد مصفوفة الربط بين بوابة الموردين ونظام ERP.</li>
                      <li>تدريب موظفي قسم الحسابات الدائنة على الفحص الرقمي.</li>
                      <li>إجراء اختبار تجريبي على 50 معاملة شراء.</li>
                    </ul>
                  </div>
                </div>
              )}

            </div>
          )}

          {/* TAB 2: ANALYSIS & GOVERNANCE */}
          {activeTab === "analysis" && (
            <div className="space-y-4 text-xs">
              <div className="p-4 rounded-2xl bg-secondary/30 border border-border space-y-3">
                <span className="font-bold text-foreground block text-sm">
                  {isRTL ? "مصفوفة الصلاحيات والحوكمة (RACI Matrix)" : "RACI Governance Matrix"}
                </span>
                <div className="space-y-2">
                  <div className="flex items-center justify-between p-2 rounded-lg bg-card border border-border">
                    <span className="text-muted-foreground">{isRTL ? "المسؤول عن التنفيذ (Responsible):" : "Responsible:"}</span>
                    <span className="font-bold text-foreground">{item.owner || "فهد القحطاني"}</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-card border border-border">
                    <span className="text-muted-foreground">{isRTL ? "المعتمد النهائي (Accountable):" : "Accountable:"}</span>
                    <span className="font-bold text-foreground">{isRTL ? "رئيس المراجعة الداخلية (CAE)" : "Chief Audit Executive"}</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-card border border-border">
                    <span className="text-muted-foreground">{isRTL ? "المستشار الفني (Consulted):" : "Consulted:"}</span>
                    <span className="font-bold text-foreground">{isRTL ? "مدير المخاطر والالتزام" : "Risk & Compliance Director"}</span>
                  </div>
                  <div className="flex items-center justify-between p-2 rounded-lg bg-card border border-border">
                    <span className="text-muted-foreground">{isRTL ? "المبلّغ بالنتيجة (Informed):" : "Informed:"}</span>
                    <span className="font-bold text-foreground">{isRTL ? "لجنة المراجعة والمجلس" : "Audit Committee & Board"}</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: EVIDENCE & FILES */}
          {activeTab === "evidence" && (
            <div className="space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-foreground">{isRTL ? "الأدلة الرقابية المرفقة:" : "Attached Audit Evidence:"}</h4>
                <Button size="sm" variant="outline" className="text-xs h-7 gap-1">
                  <Paperclip className="h-3 w-3" />
                  <span>{isRTL ? "إرفاق مستند جديد" : "Upload File"}</span>
                </Button>
              </div>

              <div className="space-y-2">
                {[
                  { name: "تقرير_مطابقة_الفواتير_Q3.pdf", size: "2.4 MB", date: "2024-10-12", user: "فهد القحطاني" },
                  { name: "عينة_أوامر_الشراء_الميدانية.xlsx", size: "1.1 MB", date: "2024-10-10", user: "نورة الدوسري" },
                  { name: "إفادة_مدير_المشتريات_رسمية.pdf", size: "850 KB", date: "2024-10-09", user: "أحمد المنصور" },
                ].map((doc, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-card border border-border flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Paperclip className="h-4 w-4 text-primary shrink-0" />
                      <div className="min-w-0">
                        <span className="font-bold text-foreground block truncate">{doc.name}</span>
                        <span className="text-[10px] text-muted-foreground">{doc.size} • {doc.date} • {doc.user}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" className="text-xs h-7 text-primary hover:underline shrink-0">
                      {isRTL ? "تحميل" : "Download"}
                    </Button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: AUDIT TRAIL */}
          {activeTab === "audit_trail" && (
            <div className="space-y-3 text-xs">
              <span className="font-bold text-foreground block">{isRTL ? "سجل النشاط وحركات التدقيق (Audit Trail):" : "Activity Log & Audit Trail:"}</span>
              <div className="space-y-2.5 border-s-2 border-border ps-3 ms-2">
                {[
                  { title: "تم إنشاء السجل في المنظومة", user: "النظام الآلي", time: "2024-10-01 09:30" },
                  { title: "تم تحديث مستوى المخاطرة إلى 'حرج'", user: "د. ناصر الشهري (CAE)", time: "2024-10-05 14:15" },
                  { title: "تم إرفاق تقرير المطابقة وأوراق العمل", user: "فهد القحطاني (مراجع أول)", time: "2024-10-12 11:20" },
                  { title: "تم إرسال مسودة الملاحظة للإدارة للتعقيب", user: "فهد القحطاني", time: "2024-10-14 16:40" },
                ].map((log, i) => (
                  <div key={i} className="relative ps-3">
                    <div className="absolute -start-[19px] top-1 h-2.5 w-2.5 rounded-full bg-primary" />
                    <span className="font-bold text-foreground block text-xs">{log.title}</span>
                    <span className="text-[10px] text-muted-foreground">{log.user} • {log.time}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Drawer Footer Actions */}
        <div className="p-4 border-t border-border bg-secondary/40 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            {onUpdateStatus && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => onUpdateStatus("مكتمل")}
                className="text-xs font-bold border-success/40 text-success hover:bg-success/10 h-8"
              >
                <CheckSquare className="h-3.5 w-3.5 ms-1" />
                {isRTL ? "اعتماد وإغلاق" : "Approve & Close"}
              </Button>
            )}
          </div>
          <Button
            size="sm"
            onClick={onClose}
            className="text-xs bg-primary text-primary-foreground font-bold h-8"
          >
            {isRTL ? "إغلاق النافذة" : "Close Drawer"}
          </Button>
        </div>

      </div>
    </div>
  );
};

export default ItemDetailDrawer;
